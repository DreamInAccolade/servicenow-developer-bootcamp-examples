// Lecture 6.7: Lab: SLA reminder engine
// Example: The hourly job
// Where: Scheduled job: SLA reminders > Periodically, every 1 hour
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 1-1: The job only calls the Script Include
// [Tip] lines 2-2: And logs a summary, every run

const sent = new SlaReminder().remindDueSoon();
gs.info('SLA reminders queued: {0}', sent);
