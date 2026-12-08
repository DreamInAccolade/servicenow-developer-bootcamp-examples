# Lecture 3.1: Where scripts run

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [client-script-make-a-field-mandatory.js](client-script-make-a-field-mandatory.js) | Make a field mandatory | Client script (onChange) vs Business rule (before) |

### Make a field mandatory

- **Client:** The user sees it right away
- **Server:** Data from APIs and imports is checked too
- **Key Idea:** setAbortAction stops the save
