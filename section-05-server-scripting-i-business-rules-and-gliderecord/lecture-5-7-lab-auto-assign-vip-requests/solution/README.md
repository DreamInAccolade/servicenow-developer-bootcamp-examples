# Lecture 5.7: Lab: auto-assign VIP requests (solution)

## [Find the agents and their load](business-rule-vip-auto-assign.js)

- Where: Business rule: VIP auto-assign > Request > before insert
- **Best Practice:** Group from a property, set on the request
- **Key Idea:** Active members start with a load of zero
- **Best Practice:** No agents? Stop, the group queue has it

## [Count and assign](business-rule-vip-auto-assign-part-2.js)

- Where: Business rule: VIP auto-assign (continued)
- **Key Idea:** One query: open requests per agent
- **Key Idea:** Overwrite the zeros with real counts
- **Best Practice:** Lowest load wins, no update() needed

## Test it: Prove it works

- Create three VIP requests in a row
- Each should go to a different agent
- Make one agent inactive, test again
- Non-VIP requests stay unassigned
