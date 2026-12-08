// Lecture 5.5: GlideAggregate
// Example: Count open requests
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-2: Filters work just like GlideRecord
// [Key Idea] lines 3-3: Ask for COUNT, the database does the work
// [Tip] lines 6-6: getAggregate() returns the number as a string

const ga = new GlideAggregate('x_hdp_request');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.query();
if (ga.next()) {
  gs.info(`Open requests: ${ga.getAggregate('COUNT')}`);
}
