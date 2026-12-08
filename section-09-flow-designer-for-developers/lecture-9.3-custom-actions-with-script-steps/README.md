# Lecture 9.3: Custom actions with script steps

Code examples shown in this lecture.

## [A Script Include does the work](01-a-script-include-does-the-work.js)

- Where to run: Script Include: DueDateCalculator  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** The schedule from our property, as in 6.2
- **Key Idea:** Same business-hours math, now reusable
- **Best Practice:** No schedule? Fail loudly. Else return the UTC value

## [The script step](02-the-script-step.js)

- Where to run: Action: Calculate due date  >  Script step  (names simplified)
- **Key Idea:** inputs and outputs: no current here
- **Best Practice:** Thin step: call the Script Include
- **Tip:** Map step outputs to action outputs

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
