# Lecture 6.5: Events

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-vip-alert.js](business-rule-vip-alert.js) | gs.eventQueue() | Business rule: VIP alert > Request > after insert |
| [script-action-vip-work-note.js](script-action-vip-work-note.js) | React with a script | Script Action: VIP work note > event: x_hdp.request.vip_created |

### gs.eventQueue()

- **Key Idea:** Event name, then the record it's about
- **Key Idea:** parm1 and parm2: two strings you choose
- **Best Practice:** Fire from an after rule, once the record is saved

### React with a script

- **Key Idea:** current and event are ready for you
- **Key Idea:** Read the parameters from the event object
- **Tip:** It runs later, so update() is fine here
