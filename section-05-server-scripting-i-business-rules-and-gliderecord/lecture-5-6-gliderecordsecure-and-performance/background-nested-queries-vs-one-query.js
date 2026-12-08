// Lecture 5.6: GlideRecordSecure and performance
// Example: Nested queries vs one query
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 1-2: A query per loop: 1,000 requests means 1,001 queries
// [Best Practice] lines 6-6: Filter on the related record in the same query
// [Tip] lines 9-9: Dot-walk to read, only for rows you need

// Slow: one extra query per request
// while (req.next()) { const a = new GlideRecord('x_hdp_asset'); a.get(...) }

// Better: filter in the query, dot-walk what you need
const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery('active=true^asset.in_repair=true');
req.query();
while (req.next()) {
  gs.info(`${req.getValue('number')}: ${req.asset.serial_number}`);
}
