# Lecture 12.1: Automated Test Framework: first test

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [atf-step-when-the-built-in-steps-aren-t-enough.js](atf-step-when-the-built-in-steps-aren-t-enough.js) | When the built-in steps aren't enough | ATF step: Run Server Side Script |

### When the built-in steps aren't enough

- **Key Idea:** steps(...).record_id: the record an earlier step created
- **Best Practice:** Read the group from the property, never a sys_id
- **Key Idea:** assertEqual: a clear name, expected, actual
