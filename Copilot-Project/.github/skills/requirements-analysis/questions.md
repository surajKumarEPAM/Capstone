# Requirements clarification prompts

Use these questions as a completeness checklist. For a new ticket, ask only relevant questions, offer a recommended default, and wait for the user's answer. Do not reopen an existing approved decision; consult `.github/context/decisions.md` and `workflow/workflow-state.json` first. Record answers and explicitly deferred questions in the requirements artifact.

## Product scope and inputs

1. Are authentication or user roles required? Default: one local owner, no login.
2. Can items be edited or deleted? Default: no; items are add-only.
3. How are duplicate item names detected? Default: trimmed, case-insensitive comparison.
4. What search fields, match behavior, and query handling are required? Default: one partial, case-insensitive box for name/category.
5. Are orders stored as records, and are IDs globally unique? Default: sequential order IDs, never reused.
6. How are money values represented and displayed? Default: integer cents internally, `$` and two decimals externally.
7. Are ratings included, and what is their range? Default: optional integer rating from 1 to 5.
8. How should simultaneous purchases of the last item be handled? Default: serialize writes; reject the later order for insufficient stock.
9. What are required fields and maximum lengths? Default: name 80, category 40, description 500; first two required after trimming.
10. Where are receipts stored? Default: `data/receipts/<orderId>.md`, excluded from version control.
11. Confirm or change price, stock, and quantity caps. Default: price 0–1000, stock 0–10000, quantity 1–20.
12. Can the same item receive repeated ratings? Default: yes; show the average.
13. What does an empty search query return? Default for a new run: all in-stock items; check approved requirements for this project.
14. Are price 0 and stock 0 allowed for new items? Default: yes.
15. How can users view a receipt? Default: confirmation with an ID and a plain-text receipt link.
16. What is the minimum order quantity? Default: whole number, at least 1.
17. Can one order contain several items? Default: one item per order.
18. Is order history required? Default: no.
19. What price input syntax is accepted? Default: plain decimal, at most two fractional digits; reject rounding and alternate formats.
20. How should control, HTML, and Markdown characters in text be handled? Default: reject control characters and escape on output; do not strip printable input.
21. What timestamp format is required? Default: ISO 8601 UTC.
22. How are lists sorted? Default: newest first for additions, name A–Z for search.
23. What uniform error structure and HTTP statuses are required? Default: stable reason codes and fixed safe messages; 400, 404, 409, 413, 500 as appropriate.
24. What happens after a corrupt data file is found? Default: retain a timestamped backup before recovery writes.

## Security and non-functional requirements

25. Which network interfaces may the server bind to? Default: loopback only, configurable port.
26. What body-size and content-type limits apply? Default: 10 KB; JSON for API writes; CSP and `X-Content-Type-Options: nosniff` for HTML.
27. What scale and latency targets apply? Default: 1,000 items and 10,000 orders; local p95 targets of 200 ms search and 500 ms page load.
28. Which browsers and accessibility requirements apply? Default: current Chrome, Edge, Firefox; labelled accessible HTML and no JS framework.
29. Which quality gates are required? Default: 90% line/branch coverage, high-severity audit clean, Node 20/22 CI, each FR/NFR traced to tests.

## Individually confirmed decisions

Use separate user questions when the choice affects architecture or data integrity: the overall numeric caps (Q11), one-item versus multi-item orders (Q17), and corruption recovery policy (Q24). Ask whether to accept the remaining recommended defaults as a batch. Store answers with who decided them; do not infer missing answers.
