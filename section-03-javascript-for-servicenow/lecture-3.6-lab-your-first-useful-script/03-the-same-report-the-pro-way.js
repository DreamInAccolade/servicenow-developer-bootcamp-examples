// The same report, the pro way
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [BEST PRACTICE] code lines 3-4: The database does the counting
// [KEY IDEA] code lines 6-8: One row per priority, not per incident
// [TIP] code lines 7-7: getDisplayValue() on the field gives the label

const ga = new GlideAggregate('incident');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.groupBy('priority');
ga.query();
while (ga.next()) {
  gs.info(ga.priority.getDisplayValue() + ': ' + ga.getAggregate('COUNT'));
}
