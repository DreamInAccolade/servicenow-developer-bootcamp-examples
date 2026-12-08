// Lecture 5.4: Encoded queries and dot-walking
// Example: addOrCondition()
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-3: VIP OR laptop
// [Key Idea] lines 4-4: Then AND active, for the whole query
// [Tip] lines 7-7: ^OR is how OR looks in an encoded query

const req = new GlideRecord('x_hdp_request');
const cond = req.addQuery('vip', true);
cond.addOrCondition('item', 'laptop');
req.addActiveQuery();
req.query();

// Same thing, encoded:  vip=true^ORitem=laptop^active=true
