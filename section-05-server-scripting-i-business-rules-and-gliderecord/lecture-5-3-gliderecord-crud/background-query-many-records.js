// Lecture 5.3: GlideRecord CRUD
// Example: Query many records
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 2-3: Filter in the query, never in the loop
// [Tip] lines 4-5: Sort, and only fetch what you need
// [Key Idea] lines 7-9: next() moves to each record in turn

const req = new GlideRecord('x_hdp_request');
req.addActiveQuery();
req.addQuery('priority', '<=', 2);
req.orderByDesc('sys_created_on');
req.setLimit(10);
req.query();
while (req.next()) {
  gs.info(`${req.getValue('number')}: ${req.getValue('short_description')}`);
}
