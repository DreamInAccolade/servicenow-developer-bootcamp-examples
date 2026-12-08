# Lecture 7.7: Catalog client scripts

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [catalog-client-script-onChange-min-lead-time.js](catalog-client-script-onChange-min-lead-time.js) | Validate a requested date | Catalog client script: Min lead time > Item: New laptop > onChange: needed_by |

### Validate a requested date

- **Key Idea:** Parse the date in the user's own format
- **Key Idea:** Midnight, two days from today
- **Best Practice:** Clear it and explain why
