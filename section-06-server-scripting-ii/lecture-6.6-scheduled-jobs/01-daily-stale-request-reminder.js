// Daily stale-request reminder
// Where: Scheduled job: Stale request reminder  >  Daily 07:00  (names simplified)
// [KEY IDEA] code lines 1-2: Three days ago, in UTC like stored values
// [KEY IDEA] code lines 3-6: Pending, untouched for three days
// [BEST PRACTICE] code lines 8-8: Don't send mail here: fire an event
// [TIP] code lines 9-9: Log what happened, every run

const cutoff = new GlideDateTime();
cutoff.addDaysUTC(-3);
const gr = new GlideRecord('x_hdp_request');
gr.addQuery('state', -5);                  // Pending
gr.addQuery('sys_updated_on', '<', cutoff.getValue());
gr.query();
while (gr.next())
  gs.eventQueue('x_hdp.request.stale', gr, gr.getValue('opened_by'));
gs.info('Stale reminders queued: {0}', gr.getRowCount());
