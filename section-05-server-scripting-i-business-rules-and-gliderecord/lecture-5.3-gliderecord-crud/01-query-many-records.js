// Query many records
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [BEST PRACTICE] code lines 2-3: Filter in the query, never in the loop
// [TIP] code lines 4-5: Sort, and only fetch what you need
// [KEY IDEA] code lines 7-9: next() moves to each record in turn

const req = new GlideRecord('x_hdp_request');
req.addActiveQuery();
req.addQuery('priority', '<=', 2);
req.orderByDesc('sys_created_on');
req.setLimit(10);
req.query();
while (req.next()) {
  gs.info(`${req.getValue('number')}: ${req.getValue('short_description')}`);
}
