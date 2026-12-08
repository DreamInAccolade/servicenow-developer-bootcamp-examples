# Lecture 7.8: Lab: Escalate with GlideAjax (solution)

## [Ask the server](script-include-RequestAjax.js)

- Where: Script Include: RequestAjax (new method)
- **Key Idea:** Group from the property, and it needs a manager
- **Tip:** An empty object means: no one to escalate to
- **Best Practice:** sys_id and name, as JSON

## [The complete script](script-include-RequestAjax-complete.js)

- Where: Script Include: RequestAjax

## [Confirm, then submit](ui-action-escalate.js)

- Where: UI Action: Escalate > Client: true > Onclick: escalate()
- **Key Idea:** Ask the server, wait for the callback
- **Key Idea:** No manager, or the agent says no: stop
- **Best Practice:** Set the field, then submit with the Action name

## [Finish on the server](ui-action-escalate-part-2.js)

- Where: UI Action: Escalate (same script, server part)
- **Key Idea:** Priority 1, the VIP group, a clear work note
- **Tip:** Save, and stay on the record

## Test it: Prove it works

- **No manager**: Clear it on the group: error
- **Cancel**: Say no in the confirm: nothing
- **Escalate**: Confirm: priority 1, manager
- _Test as an agent, never as admin_
