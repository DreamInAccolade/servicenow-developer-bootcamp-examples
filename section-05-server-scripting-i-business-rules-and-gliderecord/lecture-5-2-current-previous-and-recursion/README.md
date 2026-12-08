# Lecture 5.2: current, previous and recursion

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-track-reassignment.js](business-rule-track-reassignment.js) | Detect a reassignment | Business rule: Track reassignment > table: Request > before, update |
| [business-rule-when-you-must-update-another-way.js](business-rule-when-you-must-update-another-way.js) | When you must update another way | Business rule > after, update |

### Detect a reassignment

- **Best Practice:** Let the condition check 'changes' for you
- **Key Idea:** previous holds the old value, current the new one
- **Key Idea:** Before rule: just set the field, the save follows

### When you must update another way

- **Mistake:** Need to change this record? Use a before rule
- **Key Idea:** Get the related record, and check it exists
- **Best Practice:** Updating another record in an after rule is fine
