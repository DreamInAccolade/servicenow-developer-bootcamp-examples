# Lecture 15.3: Reviewing AI-generated work safely

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [ai-draft-spot-the-problems.js](ai-draft-spot-the-problems.js) | Spot the problems | AI draft: Script Include method |
| [script-include-reviewed-and-corrected.js](script-include-reviewed-and-corrected.js) | Reviewed and corrected | Script Include method, after review |

### Spot the problems

- **Mistake:** GlideRecord in a method callers reach: ACLs skipped
- **Mistake:** Reads every record, filters in a loop
- **Mistake:** Objects, not getValue: fragile output

### Reviewed and corrected

- **Best Practice:** GlideRecordSecure: the caller's ACLs apply
- **Best Practice:** Filter in the query, with a limit
- **Key Idea:** Plain values, in a clean structure
