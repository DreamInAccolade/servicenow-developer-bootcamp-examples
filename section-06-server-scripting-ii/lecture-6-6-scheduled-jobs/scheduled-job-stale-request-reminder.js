// Lecture 6.6: Scheduled jobs
// Example: Daily stale-request reminder
// Where: Scheduled job: Stale request reminder > Daily 07:00
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-2: Three days ago, in UTC like stored values
// [Key Idea] lines 3-6: Pending, untouched for three days
// [Best Practice] lines 8-8: Don't send mail here: fire an event
// [Tip] lines 9-9: Log what happened, every run

const cutoff = new GlideDateTime();
cutoff.addDaysUTC(-3);
const gr = new GlideRecord('x_hdp_request');
gr.addQuery('state', -5);                  // Pending
gr.addQuery('sys_updated_on', '<', cutoff.getValue());
gr.query();
while (gr.next())
  gs.eventQueue('x_hdp.request.stale', gr, gr.getValue('opened_by'));
gs.info('Stale reminders queued: {0}', gr.getRowCount());
