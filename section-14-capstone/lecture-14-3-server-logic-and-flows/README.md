# Lecture 14.3: Server logic and flows

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-vip-auto-assign.js](business-rule-vip-auto-assign.js) | The rule calls, the Script Include works | Business rule: VIP auto-assign > Request > before insert |

### The rule calls, the Script Include works

- **Tip:** Link the code to the user story
- **Best Practice:** Config comes from a property, via the Script Include
- **Key Idea:** The hard logic lives in one testable place
