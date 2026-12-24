import { readFileSync } from 'node:fs';
import { existsSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { STAGES, TICKET_ID } from '../../workflow/stages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const STATE_PATH = path.join(ROOT, 'workflow', 'workflow-state.json');
const ENV_FILE = /(^|[\s"'`=/\\])\.env(\.[\w.-]+)?(?=$|[\s"'`/\\;|&])/i;
const rootMarkdown = new Set(['README.md', 'CHANGELOG.md', 'AGENTS.md', 'IMPLEMENTATION_PLAN.md']);

function output(value) {
  process.stdout.write(`${JSON.stringify(value)}\n`);
}

function deny(reason) {
  output({ permissionDecision: 'deny', permissionDecisionReason: reason });
}

function readState() {
  return JSON.parse(readFileSync(STATE_PATH, 'utf8'));
}

function strings(value, found = []) {
  if (typeof value === 'string') found.push(value);
  else if (Array.isArray(value)) value.forEach((item) => strings(item, found));
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => strings(item, found));
  return found;
}

function targetPath(value) {
  if (typeof value !== 'string' || value.length === 0) return undefined;
  const absolute = path.isAbsolute(value) ? path.resolve(value) : path.resolve(ROOT, value);
  const relative = path.relative(ROOT, absolute);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return undefined;
  return relative.split(path.sep).join('/');
}

function inputPath(args) {
  if (!args || typeof args !== 'object') return undefined;
  for (const key of ['filePath', 'file_path', 'path', 'targetPath', 'target_path']) {
    if (typeof args[key] === 'string') return targetPath(args[key]);
  }
  return undefined;
}

function preToolUse(event) {
  const toolName = String(event.tool_name ?? event.toolName ?? '');
  const args = event.tool_input ?? event.toolArgs ?? {};
  if (strings(args).some((text) => ENV_FILE.test(text))) {
    deny('Access to .env and .env.* files is blocked by project security policy.');
    return;
  }

  if (/^(Bash|bash|powershell|execute)$/i.test(toolName)) {
    const command = strings(args).join('\n');
    if (/\bgit\s+push\s+.*(?:--force\b|-f\b)|\bgit\s+(?:reset\s+--hard|clean\b)|\bnpm\s+publish\b/i.test(command)) {
      deny('Destructive or publishing command blocked by project policy. Ask the user before attempting it.');
      return;
    }
  }

  const isEdit = /^(Edit|Write|create|edit|apply_patch|str_replace_editor)$/i.test(toolName);
  const rel = inputPath(args);
  if (!isEdit || !rel) return;

  if (
    rel.startsWith('.github/hooks/') ||
    rel === '.github/copilot-instructions.md' ||
    (rel.startsWith('workflow/') && rel.endsWith('.mjs'))
  ) {
    deny(`Protected workflow configuration cannot be edited by an agent: ${rel}. Make reviewed changes directly in the editor.`);
    return;
  }

  const docsPrefix = `docs/${TICKET_ID}/`;
  const markdown = path.posix.extname(rel).toLowerCase() === '.md';
  if (rel.startsWith(docsPrefix)) {
    const artifact = rel.slice(docsPrefix.length);
    const allowed = ['user-story.md', 'run-report.md', ...STAGES.flatMap((stage) => stage.artifacts)];
    if (!allowed.includes(artifact)) {
      deny(`Artifact path is not allowlisted: ${rel}. Check workflow/stages.mjs.`);
      return;
    }
    const owner = STAGES.find((stage) => stage.artifacts.includes(artifact));
    if (owner?.requires) {
      try {
        const state = readState();
        if (!state.approvedStages?.includes(owner.requires)) {
          deny(`Cannot edit ${rel}: prerequisite stage "${owner.requires}" is not approved.`);
          return;
        }
      } catch {
        deny('Cannot verify workflow prerequisites; repair workflow/workflow-state.json before editing SDLC artifacts.');
        return;
      }
    }
  } else if (markdown && !rel.startsWith('.github/') && !rootMarkdown.has(rel)) {
    deny(`Markdown outside docs/${TICKET_ID}/ is not allowed: ${rel}.`);
    return;
  }

  const isCodeOrTest = rel.startsWith('src/') || rel.startsWith('__tests__/');
  if (isCodeOrTest) {
    let state;
    try {
      state = readState();
    } catch {
      deny('Cannot verify workflow approvals; repair workflow/workflow-state.json before editing application code or tests.');
      return;
    }
    if (!state.approvedStages?.includes('testing-design')) {
      deny('Application code and tests are gated until the testing-design stage is approved.');
    }
  }
}

function postToolUse(event) {
  const toolName = String(event.tool_name ?? event.toolName ?? '');
  if (!/^(Edit|Write|create|edit|apply_patch|str_replace_editor)$/i.test(toolName)) return;
  const rel = inputPath(event.tool_input ?? event.toolArgs ?? {});
  if (!rel) return;
  const absolute = path.resolve(ROOT, rel);
  const notes = [];

  if (/\.m?ts$/i.test(rel) && /^(src|__tests__)\//.test(rel)) {
    const prettier = path.join(ROOT, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
    if (existsSync(absolute) && existsSync(prettier)) {
      const formatted = spawnSync(process.execPath, [prettier, '--write', '--config', '.prettierrc', absolute], {
        cwd: ROOT,
        encoding: 'utf8',
        timeout: 15000,
      });
      if (formatted.status !== 0) notes.push(`Prettier did not complete successfully for ${rel}; inspect the command output.`);
    }
  }

  if (rel.endsWith('.json') && existsSync(absolute)) {
    try {
      JSON.parse(readFileSync(absolute, 'utf8'));
    } catch (error) {
      notes.push(`${rel} is invalid JSON: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (rel.startsWith('src/') && rel.endsWith('.ts')) {
    const checked = spawnSync('npm run check-types', { cwd: ROOT, encoding: 'utf8', shell: true, timeout: 30000 });
    if (checked.status !== 0) notes.push(`Type check failed after editing ${rel}. Run npm run check-types and fix the reported errors.`);
  }

  if (notes.length) output({ additionalContext: notes.join('\n') });
}

let raw = '';
for await (const chunk of process.stdin) raw += chunk;
let event;
try {
  event = JSON.parse(raw);
} catch {
  process.stderr.write('copilot-workflow: invalid hook event JSON\n');
  output({});
  process.exit(0);
}

switch (event.hook_event_name ?? event.hookEventName) {
  case 'SessionStart': {
    try {
      const state = readState();
      const completed = STAGES.every((stage) => state.approvedStages?.includes(stage.stage));
      output({
        additionalContext: [
          `Workflow ${state.workflowId}: ${state.currentStage} (${state.status}).`,
          `Approved stages: ${state.approvedStages?.join(', ') || 'none'}.`,
          completed
            ? 'The recorded run is complete. Do not reset or silently restart it; ask before creating a distinct run.'
            : 'Follow stage order; stop at every human approval gate and wait for explicit approval.',
          'Read workflow/stages.mjs and .github/copilot-instructions.md before SDLC work.',
        ].join('\n'),
      });
    } catch {
      output({ additionalContext: 'Workflow state is missing or invalid. Ask the user before continuing SDLC work.' });
    }
    break;
  }
  case 'PreToolUse':
    preToolUse(event);
    break;
  case 'PostToolUse':
    postToolUse(event);
    break;
  default:
    output({});
}
