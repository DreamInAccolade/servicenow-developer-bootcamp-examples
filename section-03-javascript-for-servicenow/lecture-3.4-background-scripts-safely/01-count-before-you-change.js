// Count before you change
// Where: Scripts - Background  ·  scope: global
// [TIP] code lines 1-1: Keep the query in one place
// [KEY IDEA] code lines 2-5: GlideAggregate counts without loading records
// [MISTAKE] code lines 7-7: Expected 5 and got 5,000? Stop right there

var QUERY = 'active=true^categoryISEMPTY';
var ga = new GlideAggregate('incident');
ga.addEncodedQuery(QUERY);
ga.addAggregate('COUNT');
ga.query();
if (ga.next()) {
  gs.info('Records that would change: ' + ga.getAggregate('COUNT'));
}
