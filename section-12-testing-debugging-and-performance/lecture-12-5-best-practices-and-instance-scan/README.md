# Lecture 12.5: Best practices and Instance Scan

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-vip-assignment.js](business-rule-vip-assignment.js) | One small refactor | Business rule: VIP assignment |

### One small refactor

- **Mistake:** A hard-coded sys_id breaks on the next instance
- **Best Practice:** Comments say why, not what
- **Key Idea:** The Script Include owns the lookup: easy to test
