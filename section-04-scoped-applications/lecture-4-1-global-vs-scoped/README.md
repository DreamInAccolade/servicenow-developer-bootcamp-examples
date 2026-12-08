# Lecture 4.1: Global vs scoped

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [compare-same-job-two-scopes.js](compare-same-job-two-scopes.js) | Same job, two scopes | Global script vs scoped script |

### Same job, two scopes

- **Mistake:** gs.log is not available in scoped apps
- **Best Practice:** Use gs.info, gs.warn and gs.error
- **Key Idea:** From another scope, use the full scoped name
