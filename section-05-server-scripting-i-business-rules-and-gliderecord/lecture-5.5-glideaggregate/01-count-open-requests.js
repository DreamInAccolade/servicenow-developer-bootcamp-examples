// Count open requests
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-2: Filters work just like GlideRecord
// [KEY IDEA] code lines 3-3: Ask for COUNT, the database does the work
// [TIP] code lines 6-6: getAggregate() returns the number as a string

const ga = new GlideAggregate('x_hdp_request');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.query();
if (ga.next()) {
  gs.info(`Open requests: ${ga.getAggregate('COUNT')}`);
}
