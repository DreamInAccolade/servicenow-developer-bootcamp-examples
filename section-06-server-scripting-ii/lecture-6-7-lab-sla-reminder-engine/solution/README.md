# Lecture 6.7: Lab: SLA reminder engine (solution)

## [The time window](script-include-SlaReminder.js)

- Where: Script Include: SlaReminder > scope: Help Desk Plus
- **Key Idea:** The Script Include pattern, type up front
- **Key Idea:** A one hour window, starting one hour ahead
- **Best Practice:** A small helper does the query

## [Find and fire](script-include-SlaReminder-part-2.js)

- Where: Script Include: SlaReminder (continued)
- **Key Idea:** Active requests that have an agent
- **Best Practice:** Greater or equal, then strictly less: no overlaps
- **Key Idea:** One event per request, return how many

## [The complete script](script-include-SlaReminder-complete.js)

- Where: Script Include: SlaReminder

## [The hourly job](scheduled-job-sla-reminders.js)

- Where: Scheduled job: SLA reminders > Periodically, every 1 hour
- **Best Practice:** The job only calls the Script Include
- **Tip:** And logs a summary, every run

## Test it: Prove it works

- **Set up**: Save a request, then set due to ~90 min
- **Execute Now**: Run the job once
- **Check**: System Logs and the email log
- _A request due in 30 minutes should NOT be picked_
