# Lecture 6.4: Script Includes

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [script-include-VipAssignment.js](script-include-VipAssignment.js) | A Script Include class | Script Include: VipAssignment > scope: Help Desk Plus |
| [business-rule-vip-auto-assign.js](business-rule-vip-auto-assign.js) | Use it from a business rule | Business rule: VIP auto-assign > Request > before insert |

### A Script Include class

- **Key Idea:** Class.create() and a prototype: the classic pattern
- **Key Idea:** initialize() runs when you call new
- **Tip:** type must match the Script Include name

### Use it from a business rule

- **Key Idea:** Inside the same scope, just use the name
- **Best Practice:** The rule stays short and readable
- **Tip:** From another scope: new x_hdp.VipAssignment()
