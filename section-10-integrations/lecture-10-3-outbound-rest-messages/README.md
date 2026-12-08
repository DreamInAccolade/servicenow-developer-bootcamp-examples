# Lecture 10.3: Outbound REST Messages

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-holiday-check.js](business-rule-holiday-check.js) | Call it from a business rule | Business rule: Holiday check > Request > async, after insert/update |

### Call it from a business rule

- **Key Idea:** Message and method by name, fill the variables
- **Best Practice:** Check the status before you trust the body
- **Key Idea:** Parse JSON, then act on the result
