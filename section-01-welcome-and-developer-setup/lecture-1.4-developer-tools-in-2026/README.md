# Lecture 1.4: Developer tools in 2026

Code examples shown in this lecture.

## [A business rule in Studio](01-a-business-rule-in-studio.js)

- Where to run: Business rule: Route P1 incidents  (before insert)
- **Key Idea:** current is the record being saved
- **Guard:** Only act when the field is really empty
- **Mistake:** Before rules never need current.update()

## [Scripts - Background: count incidents](02-scripts-background-count-incidents.js)

- Where to run: System Definition > Scripts - Background
- **Why:** GlideAggregate counts on the database, not in a loop
- **How:** COUNT grouped by priority: one row per priority
- **Mistake:** Don't loop over every record just to count it

## [Prompt like a developer](03-prompt-like-a-developer.txt)

- Where to run: Build Agent prompt
- **Be Specific:** Name the table and what it extends
- **Be Specific:** List fields with their types and rules
- **Mistake:** Always review what it builds before you keep it

## [The same table, as code](04-the-same-table-as-code.ts)

- Where to run: src/fluent/request.now.ts
- **Step 1:** Everything comes from @servicenow/sdk/core
- **Tip:** Your real scope prefix will be different
- **Why Code:** Fields are typed columns, checked before you deploy

## [Test an API in seconds](05-test-an-api-in-seconds.txt)

- Where to run: GET  /api/now/table/incident
- **Step 1:** The Table API: every table is an endpoint
- **Best Practice:** Filter, pick fields and limit: small, fast responses
- **Read It:** Results always come back inside result

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
