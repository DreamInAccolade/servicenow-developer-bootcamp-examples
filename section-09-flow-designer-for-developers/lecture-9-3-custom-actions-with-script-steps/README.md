# Lecture 9.3: Custom actions with script steps

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [script-include-DueDateCalculator.js](script-include-DueDateCalculator.js) | A Script Include does the work | Script Include: DueDateCalculator > scope: Help Desk Plus |
| [flow-action-calculate-due-date-script-step.js](flow-action-calculate-due-date-script-step.js) | The script step | Action: Calculate due date > Script step |

### A Script Include does the work

- **Key Idea:** The schedule from our property, as in 6.2
- **Key Idea:** Same business-hours math, now reusable
- **Best Practice:** No schedule? Fail loudly. Else return the UTC value

### The script step

- **Key Idea:** inputs and outputs: no current here
- **Best Practice:** Thin step: call the Script Include
- **Tip:** Map step outputs to action outputs
