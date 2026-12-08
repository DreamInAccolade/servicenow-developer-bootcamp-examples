// Lecture 3.4: Background scripts safely
// Example: Count before you change
// Where: Scripts - Background | scope: global
// Scope: global
// [Tip] lines 1-1: Keep the query in one place
// [Key Idea] lines 2-5: GlideAggregate counts without loading records
// [Mistake] lines 7-7: Expected 5 and got 5,000? Stop right there

var QUERY = 'active=true^categoryISEMPTY';
var ga = new GlideAggregate('incident');
ga.addEncodedQuery(QUERY);
ga.addAggregate('COUNT');
ga.query();
if (ga.next()) {
  gs.info('Records that would change: ' + ga.getAggregate('COUNT'));
}
