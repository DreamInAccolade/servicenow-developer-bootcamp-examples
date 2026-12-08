# Lecture 6.1: GlideSystem (gs)

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-log-at-the-right-level.js](business-rule-log-at-the-right-level.js) | Log at the right level | Business rule > Request |
| [business-rule-talk-to-the-user.js](business-rule-talk-to-the-user.js) | Talk to the user | Business rule > Request > before insert |
| [script-include-the-current-user.js](script-include-the-current-user.js) | The current user | Script Include > scope: Help Desk Plus |

### Log at the right level

- **Key Idea:** debug: only written when verbosity is debug
- **Key Idea:** info for normal events, warn for odd ones
- **Tip:** {0} {1} placeholders keep messages tidy

### Talk to the user

- **Key Idea:** A blue message at the top of the form
- **Key Idea:** Error message, stop the save, and return
- **Tip:** setAbortAction only works in before rules

### The current user

- **Key Idea:** sys_id and display name of the logged-in user
- **Key Idea:** hasRole checks roles, including contained ones
- **Tip:** Admins pass every hasRole check
