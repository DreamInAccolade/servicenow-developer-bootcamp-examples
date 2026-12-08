# Lecture 6.7: Lab: SLA reminder engine

_Warn agents an hour before a request is due_

## Your mission: What you'll build

- **Script Include**: SlaReminder, with remindDueSoon()
- **Event**: x_hdp.request.due_soon
- **Notification**: Email the agent in parm1
- **Scheduled job**: Runs every hour

## Hints: Before you start

- Look one to two hours ahead, not zero to two
- Each hourly run then sees a request once
- Skip requests with nobody assigned
- Pause now, and come back when done

## How to use this folder

1. Try it yourself first: `starter/` has a stub for each script, with TODOs.
2. Then compare with `solution/` (full code and the steps from the solution video).

## Files

| Starter | Solution | Where it goes |
|---|---|---|
| [starter/script-include-SlaReminder.js](starter/script-include-SlaReminder.js) | [solution/script-include-SlaReminder.js](solution/script-include-SlaReminder.js) | Script Include: SlaReminder > scope: Help Desk Plus |
| [starter/script-include-SlaReminder-part-2.js](starter/script-include-SlaReminder-part-2.js) | [solution/script-include-SlaReminder-part-2.js](solution/script-include-SlaReminder-part-2.js) | Script Include: SlaReminder (continued) |
| [starter/script-include-SlaReminder-complete.js](starter/script-include-SlaReminder-complete.js) | [solution/script-include-SlaReminder-complete.js](solution/script-include-SlaReminder-complete.js) | Script Include: SlaReminder |
| [starter/scheduled-job-sla-reminders.js](starter/scheduled-job-sla-reminders.js) | [solution/scheduled-job-sla-reminders.js](solution/scheduled-job-sla-reminders.js) | Scheduled job: SLA reminders > Periodically, every 1 hour |
