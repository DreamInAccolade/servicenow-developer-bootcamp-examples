// The hourly job
// Where: Scheduled job: SLA reminders  >  Periodically, every 1 hour  (names simplified)
// [BEST PRACTICE] code lines 1-1: The job only calls the Script Include
// [TIP] code lines 2-2: And logs a summary, every run

const sent = new SlaReminder().remindDueSoon();
gs.info('SLA reminders queued: {0}', sent);
