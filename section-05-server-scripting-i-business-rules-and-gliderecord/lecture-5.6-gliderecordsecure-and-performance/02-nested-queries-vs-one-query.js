// Nested queries vs one query
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [MISTAKE] code lines 1-2: A query per loop: 1,000 requests means 1,001 queries
// [BEST PRACTICE] code lines 6-6: Filter on the related record in the same query
// [TIP] code lines 9-9: Dot-walk to read, only for rows you need

// Slow: one extra query per request
// while (req.next()) { const a = new GlideRecord('x_hdp_asset'); a.get(...) }

// Better: filter in the query, dot-walk what you need
const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery('active=true^asset.in_repair=true');
req.query();
while (req.next()) {
  gs.info(`${req.getValue('number')}: ${req.asset.serial_number}`);
}
