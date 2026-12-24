# Durable project decisions

The authoritative, date-stamped approval history is `workflow/workflow-state.json`; this file summarizes current product decisions for agent context.

- Price range: 0.00–1000.00; stock range: 0–10000; order quantity: 1–20.
- One item per order; oversell returns HTTP 409.
- Stock-zero items are hidden from search and remain visible in the add-item list; there is no restock flow.
- Average ratings display one decimal place with half-up rounding; money has two decimals and no thousands separator.
- Missing optional receipt fields display `Not Found`; Markdown special characters are escaped.
- Missing data starts an empty shop without a backup; corrupt data gets a timestamped, filesystem-safe backup.
- Receipts are written before the data file; a missing receipt for a valid order is regenerated on view.
- Non-JSON writes return 400 `UNSUPPORTED_MEDIA_TYPE`; malformed or unknown receipt IDs return the same 404 response.
- Bind to loopback, validate Host/Origin, serialize writes, and avoid runtime dependencies.
- Review `requirements.md`, `architecture.md`, `api-design.md`, and `design-review.md` for authoritative detail and exceptions.
