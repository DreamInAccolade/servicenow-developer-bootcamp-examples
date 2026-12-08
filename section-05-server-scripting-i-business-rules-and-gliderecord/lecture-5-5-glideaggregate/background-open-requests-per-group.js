// Lecture 5.5: GlideAggregate
// Example: Open requests per group
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 4-4: One result row per assignment group
// [Tip] lines 5-5: Sort groups by their count
// [Key Idea] lines 8-9: Read the group's name and its count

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
