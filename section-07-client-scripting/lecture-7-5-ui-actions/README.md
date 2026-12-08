# Lecture 7.5: UI Actions

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [ui-action-escalate.js](ui-action-escalate.js) | The Escalate button | UI Action: Escalate > Request > Form button |
| [ui-action-escalate-part-2.js](ui-action-escalate-part-2.js) | Check first, then submit | UI Action: Escalate > Client: true > Onclick: escalate() |

### The Escalate button

- **Key Idea:** The Condition decides who sees the button
- **Key Idea:** Server code: current is the record on screen
- **Tip:** Stay on the same record afterwards

### Check first, then submit

- **Key Idea:** Runs in the browser when clicked
- **Key Idea:** Submits the form with the Action name
- **Tip:** window is undefined only on the server
