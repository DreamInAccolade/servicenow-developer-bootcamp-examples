# Lecture 1.4: Developer tools in 2026

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-route-p1-incidents.js](business-rule-route-p1-incidents.js) | A business rule in Studio | Business rule: Route P1 incidents (before insert) |
| [background-count-incidents.js](background-count-incidents.js) | Scripts - Background: count incidents | System Definition > Scripts - Background |
| [prompt-like-a-developer.txt](prompt-like-a-developer.txt) | Prompt like a developer | Build Agent prompt |
| [fluent-the-same-table-as-code.ts](fluent-the-same-table-as-code.ts) | The same table, as code | src/fluent/request.now.ts |
| [rest-test-an-api-in-seconds.http](rest-test-an-api-in-seconds.http) | Test an API in seconds | GET /api/now/table/incident |

### A business rule in Studio

- **Key Idea:** current is the record being saved
- **Guard:** Only act when the field is really empty
- **Mistake:** Before rules never need current.update()

### Scripts - Background: count incidents

- **Why:** GlideAggregate counts on the database, not in a loop
- **How:** COUNT grouped by priority: one row per priority
- **Mistake:** Don't loop over every record just to count it

### Prompt like a developer

- **Be Specific:** Name the table and what it extends
- **Be Specific:** List fields with their types and rules
- **Mistake:** Always review what it builds before you keep it

### The same table, as code

- **Step 1:** Everything comes from @servicenow/sdk/core
- **Tip:** Your real scope prefix will be different
- **Why Code:** Fields are typed columns, checked before you deploy

### Test an API in seconds

- **Step 1:** The Table API: every table is an endpoint
- **Best Practice:** Filter, pick fields and limit: small, fast responses
- **Read It:** Results always come back inside result
