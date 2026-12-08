# Lecture 6.6: Scheduled jobs

Code examples shown in this lecture.

## [Daily stale-request reminder](01-daily-stale-request-reminder.js)

- Where to run: Scheduled job: Stale request reminder  >  Daily 07:00  (names simplified)
- **Key Idea:** Three days ago, in UTC like stored values
- **Key Idea:** Pending, untouched for three days
- **Best Practice:** Don't send mail here: fire an event
- **Tip:** Log what happened, every run

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
