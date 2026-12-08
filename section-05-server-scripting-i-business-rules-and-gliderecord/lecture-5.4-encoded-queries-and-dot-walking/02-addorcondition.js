// addOrCondition()
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 2-3: VIP OR laptop
// [KEY IDEA] code lines 4-4: Then AND active, for the whole query
// [TIP] code lines 7-7: ^OR is how OR looks in an encoded query

const req = new GlideRecord('x_hdp_request');
const cond = req.addQuery('vip', true);
cond.addOrCondition('item', 'laptop');
req.addActiveQuery();
req.query();

// Same thing, encoded:  vip=true^ORitem=laptop^active=true
