// Lecture 3.6: Lab: your first useful script
// Example: The same report, the pro way
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Best Practice] lines 3-4: The database does the counting
// [Key Idea] lines 6-8: One row per priority, not per incident
// [Tip] lines 7-7: getDisplayValue() on the field gives the label

const ga = new GlideAggregate('incident');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.groupBy('priority');
ga.query();
while (ga.next()) {
  gs.info(ga.priority.getDisplayValue() + ': ' + ga.getAggregate('COUNT'));
}
