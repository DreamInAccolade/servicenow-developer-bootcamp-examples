# Lecture 7.1: Client scripts

Code examples shown in this lecture.

## [Warn when priority is set to 1](01-warn-when-priority-is-set-to-1.js)

- Where to run: Client script: Priority warning  >  Request  >  onChange: Priority  (names simplified)
- **Key Idea:** Skip the form load and empty values
- **Best Practice:** Clear old messages first
- **Tip:** 1 is the stored value, Critical is the label

## [Stop a bad save](02-stop-a-bad-save.js)

- Where to run: Client script: VIP needs details  >  Request  >  onSubmit  (names simplified)
- **Mistake:** True/false fields come back as strings
- **Key Idea:** Tell the user what's wrong
- **Key Idea:** return false cancels the save

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
