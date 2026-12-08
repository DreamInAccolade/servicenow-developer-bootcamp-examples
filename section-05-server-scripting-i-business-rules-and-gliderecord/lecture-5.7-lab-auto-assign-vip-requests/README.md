# Lecture 5.7: Lab: auto-assign VIP requests

Code examples shown in this lecture.

## [Find the agents and their load](01-find-the-agents-and-their-load.js)

- Where to run: Business rule: VIP auto-assign  >  Request  >  before insert  (names simplified)
- **Best Practice:** Group from a property, set on the request
- **Key Idea:** Active members start with a load of zero
- **Best Practice:** No agents? Stop, the group queue has it

## [Count and assign](02-count-and-assign.js)

- Where to run: Business rule: VIP auto-assign  (continued)
- **Key Idea:** One query: open requests per agent
- **Key Idea:** Overwrite the zeros with real counts
- **Best Practice:** Lowest load wins, no update() needed

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
