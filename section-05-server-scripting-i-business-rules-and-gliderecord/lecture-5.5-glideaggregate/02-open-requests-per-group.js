// Open requests per group
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 4-4: One result row per assignment group
// [TIP] code lines 5-5: Sort groups by their count
// [KEY IDEA] code lines 8-9: Read the group's name and its count

const ga = new GlideAggregate('x_hdp_request');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.groupBy('assignment_group');
ga.orderByAggregate('COUNT');
ga.query();
while (ga.next()) {
  const group = ga.assignment_group.getDisplayValue() || 'Unassigned';
  gs.info(`${group}: ${ga.getAggregate('COUNT')}`);
}
