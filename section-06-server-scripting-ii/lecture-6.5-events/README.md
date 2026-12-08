# Lecture 6.5: Events

Code examples shown in this lecture.

## [gs.eventQueue()](01-gs-eventqueue.js)

- Where to run: Business rule: VIP alert  >  Request  >  after insert  (names simplified)
- **Key Idea:** Event name, then the record it's about
- **Key Idea:** parm1 and parm2: two strings you choose
- **Best Practice:** Fire from an after rule, once the record is saved

## [React with a script](02-react-with-a-script.js)

- Where to run: Script Action: VIP work note  >  event: x_hdp.request.vip_created  (names simplified)
- **Key Idea:** current and event are ready for you
- **Key Idea:** Read the parameters from the event object
- **Tip:** It runs later, so update() is fine here

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
