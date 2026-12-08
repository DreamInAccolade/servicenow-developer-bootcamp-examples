# Lecture 6.6: Scheduled jobs

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [scheduled-job-stale-request-reminder.js](scheduled-job-stale-request-reminder.js) | Daily stale-request reminder | Scheduled job: Stale request reminder > Daily 07:00 |

### Daily stale-request reminder

- **Key Idea:** Three days ago, in UTC like stored values
- **Key Idea:** Pending, untouched for three days
- **Best Practice:** Don't send mail here: fire an event
- **Tip:** Log what happened, every run
