# Lecture 5.7: Lab: auto-assign VIP requests

_A business rule that sends each VIP request to the least busy agent_

## Your mission: What you'll build

- **Trigger**: New VIP request with no assignee
- **Find agents**: Active members of the VIP group
- **Load**: Count open requests per agent
- **Assign**: Pick the agent with the fewest

## Hints: Before you start

- Use a before insert rule on Request
- Group members live in sys_user_grmember
- One GlideAggregate, grouped by assigned_to
- Pause now, and come back when done

## How to use this folder

1. Try it yourself first: `starter/` has a stub for each script, with TODOs.
2. Then compare with `solution/` (full code and the steps from the solution video).

## Files

| Starter | Solution | Where it goes |
|---|---|---|
| [starter/business-rule-vip-auto-assign.js](starter/business-rule-vip-auto-assign.js) | [solution/business-rule-vip-auto-assign.js](solution/business-rule-vip-auto-assign.js) | Business rule: VIP auto-assign > Request > before insert |
| [starter/business-rule-vip-auto-assign-part-2.js](starter/business-rule-vip-auto-assign-part-2.js) | [solution/business-rule-vip-auto-assign-part-2.js](solution/business-rule-vip-auto-assign-part-2.js) | Business rule: VIP auto-assign (continued) |
