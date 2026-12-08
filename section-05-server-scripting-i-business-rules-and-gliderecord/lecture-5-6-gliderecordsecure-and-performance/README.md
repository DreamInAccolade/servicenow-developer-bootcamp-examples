# Lecture 5.6: GlideRecordSecure and performance

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [script-include-same-query-two-results.js](script-include-same-query-two-results.js) | Same query, two results | Script Include > scope: Help Desk Plus |
| [background-nested-queries-vs-one-query.js](background-nested-queries-vs-one-query.js) | Nested queries vs one query | Scripts - Background > scope: Help Desk Plus |

### Same query, two results

- **Key Idea:** Every record, whoever is logged in
- **Key Idea:** Only what the current user's ACLs allow
- **Mistake:** getRowCount() can still count hidden rows

### Nested queries vs one query

- **Mistake:** A query per loop: 1,000 requests means 1,001 queries
- **Best Practice:** Filter on the related record in the same query
- **Tip:** Dot-walk to read, only for rows you need
