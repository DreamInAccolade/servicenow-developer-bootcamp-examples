# Lecture 7.1: Client scripts

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [client-script-onChange-priority-warning.js](client-script-onChange-priority-warning.js) | Warn when priority is set to 1 | Client script: Priority warning > Request > onChange: Priority |
| [client-script-onSubmit-vip-needs-details.js](client-script-onSubmit-vip-needs-details.js) | Stop a bad save | Client script: VIP needs details > Request > onSubmit |

### Warn when priority is set to 1

- **Key Idea:** Skip the form load and empty values
- **Best Practice:** Clear old messages first
- **Tip:** 1 is the stored value, Critical is the label

### Stop a bad save

- **Mistake:** True/false fields come back as strings
- **Key Idea:** Tell the user what's wrong
- **Key Idea:** return false cancels the save
