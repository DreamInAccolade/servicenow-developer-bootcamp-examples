// Lecture 5.3: GlideRecord CRUD
// Example: Close stale pending requests
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-3: Pending, and untouched for 14 days
// [Best Practice] lines 4-4: A safety limit while you test
// [Tip] lines 7-11: Each update() runs business rules

const req = new GlideRecord('x_hdp_request');
req.addQuery('state', -5);  // Pending
req.addQuery('sys_updated_on', '<', gs.daysAgoStart(14));
req.setLimit(200);
req.query();
gs.info(`Closing ${req.getRowCount()} stale requests`);
while (req.next()) {
  req.setValue('state', 4);  // Closed Incomplete
  req.work_notes = 'Closed: no reply for 14 days';
  req.update();
}
