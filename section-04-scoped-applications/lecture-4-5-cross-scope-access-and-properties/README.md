# Lecture 4.5: Cross-scope access and properties

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-read-a-global-table-from-the-scope.js](background-read-a-global-table-from-the-scope.js) | Read a global table from the scope | Scripts - Background > scope: Help Desk Plus |
| [script-include-make-the-app-configurable.js](script-include-make-the-app-configurable.js) | Make the app configurable | Script Include > scope: Help Desk Plus |

### Read a global table from the scope

- **Key Idea:** A global table, used from our scope
- **Key Idea:** Reading works when the table allows other scopes
- **Tip:** Then check Application Cross-Scope Access

### Make the app configurable

- **Best Practice:** Prefixed with the scope, created inside the app
- **Key Idea:** Always give a default, and convert the type
- **Tip:** An admin changes the limit, no code change
