# Lecture 11.3: Data resources, client scripts and UI interactions

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [ui-builder-client-script-apply-item-filter.js](ui-builder-client-script-apply-item-filter.js) | Build the condition in one place | UI Builder > Client script: Apply item filter |

### Build the condition in one place

- **Key Idea:** payload.value is an array: take the first id
- **Key Idea:** Build the encoded query: all means no item filter
- **Best Practice:** api.setState: the bound list refreshes
