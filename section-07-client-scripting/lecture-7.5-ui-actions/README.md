# Lecture 7.5: UI Actions

Code examples shown in this lecture.

## [The Escalate button](01-the-escalate-button.js)

- Where to run: UI Action: Escalate  >  Request  >  Form button  (names simplified)
- **Key Idea:** The Condition decides who sees the button
- **Key Idea:** Server code: current is the record on screen
- **Tip:** Stay on the same record afterwards

## [Check first, then submit](02-check-first-then-submit.js)

- Where to run: UI Action: Escalate  >  Client: true  >  Onclick: escalate()  (names simplified)
- **Key Idea:** Runs in the browser when clicked
- **Key Idea:** Submits the form with the Action name
- **Tip:** window is undefined only on the server

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
