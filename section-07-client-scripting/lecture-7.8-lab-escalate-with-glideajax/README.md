# Lecture 7.8: Lab: Escalate with GlideAjax

Code examples shown in this lecture.

## [Ask the server](01-ask-the-server.js)

- Where to run: Script Include: RequestAjax  (new method)  (names simplified)
- **Key Idea:** Group from the property, and it needs a manager
- **Tip:** An empty object means: no one to escalate to
- **Best Practice:** sys_id and name, as JSON

## [Confirm, then submit](02-confirm-then-submit.js)

- Where to run: UI Action: Escalate  >  Client: true  >  Onclick: escalate()  (names simplified)
- **Key Idea:** Ask the server, wait for the callback
- **Key Idea:** No manager, or the agent says no: stop
- **Best Practice:** Set the field, then submit with the Action name

## [Finish on the server](03-finish-on-the-server.js)

- Where to run: UI Action: Escalate  (same script, server part)
- **Key Idea:** Priority 1, the VIP group, a clear work note
- **Tip:** Save, and stay on the record

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
