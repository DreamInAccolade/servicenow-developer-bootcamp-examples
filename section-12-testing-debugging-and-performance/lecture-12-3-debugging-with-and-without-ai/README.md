# Lecture 12.3: Debugging, with and without AI

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-notify-vip-manager.js](business-rule-notify-vip-manager.js) | Why does this rule never fire? | Business rule: Notify VIP manager (the bug) |

### Why does this rule never fire?

- **Mistake:** getValue on a boolean returns '1' or '0'
- **Key Idea:** Compare to '1', or use current.vip == true
- **Tip:** A log line here would have shown '1' in seconds
