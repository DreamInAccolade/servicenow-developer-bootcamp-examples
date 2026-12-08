# Lecture 7.2: GlideForm (g_form) in depth

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [client-script-onChange-item-rules.js](client-script-onChange-item-rules.js) | A form that adapts | Client script: Item rules > Request > onChange: Item |
| [client-script-onChange-asset-check.js](client-script-onChange-asset-check.js) | getReference with a callback | Client script: Asset check > Request > onChange: Asset |

### A form that adapts

- **Key Idea:** Clear the old hint, then add a new one
- **Mistake:** Clear the field before you hide it
- **Key Idea:** A new laptop has no existing asset

### getReference with a callback

- **Best Practice:** Always pass a callback: the call is async
- **Tip:** Values on the record are strings
- **Key Idea:** Clear the old message, every time
