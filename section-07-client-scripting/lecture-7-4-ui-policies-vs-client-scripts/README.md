# Lecture 7.4: UI policies vs client scripts

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [client-script-onChange-vip-description-rule.js](client-script-onChange-vip-description-rule.js) | The same rule, in code | Client script: VIP description rule > Request > onChange: VIP |

### The same rule, in code

- **Key Idea:** Also runs on load, so the form starts right
- **Tip:** Works, but you must handle both directions
