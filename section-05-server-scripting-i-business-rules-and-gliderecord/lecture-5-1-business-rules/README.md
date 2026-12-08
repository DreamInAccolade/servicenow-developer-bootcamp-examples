# Lecture 5.1: Business rules

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-vip-priority.js](business-rule-vip-priority.js) | VIP requests get priority 1 | Business rule: VIP priority > table: Request > before, insert and update |

### VIP requests get priority 1

- **Key Idea:** current is the record being saved
- **Best Practice:** Filter in the condition builder, not the script
- **Mistake:** Before rule: no current.update() needed
