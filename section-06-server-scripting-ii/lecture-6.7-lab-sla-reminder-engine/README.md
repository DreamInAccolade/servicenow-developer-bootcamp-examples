# Lecture 6.7: Lab: SLA reminder engine

Code examples shown in this lecture.

## [The time window](01-the-time-window.js)

- Where to run: Script Include: SlaReminder  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** The Script Include pattern, type up front
- **Key Idea:** A one hour window, starting one hour ahead
- **Best Practice:** A small helper does the query

## [Find and fire](02-find-and-fire.js)

- Where to run: Script Include: SlaReminder  (continued)
- **Key Idea:** Active requests that have an agent
- **Best Practice:** Greater or equal, then strictly less: no overlaps
- **Key Idea:** One event per request, return how many

## [The hourly job](03-the-hourly-job.js)

- Where to run: Scheduled job: SLA reminders  >  Periodically, every 1 hour  (names simplified)
- **Best Practice:** The job only calls the Script Include
- **Tip:** And logs a summary, every run

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
