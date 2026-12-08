// Lecture 4.5: Cross-scope access and properties
// Example: Read a global table from the scope
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-1: A global table, used from our scope
// [Key Idea] lines 2-4: Reading works when the table allows other scopes
// [Tip] lines 9-9: Then check Application Cross-Scope Access

const inc = new GlideRecord('incident');
inc.addQuery('active', true);
inc.addQuery('priority', 1);
inc.query();
let count = 0;
while (inc.next()) {
  count++;
}
gs.info(`Open P1 incidents: ${count}`);
