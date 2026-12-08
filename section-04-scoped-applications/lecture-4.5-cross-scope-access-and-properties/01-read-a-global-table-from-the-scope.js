// Read a global table from the scope
// Where: Scripts - Background  >  scope: Help Desk Plus
// [KEY IDEA] code lines 1-1: A global table, used from our scope
// [KEY IDEA] code lines 2-4: Reading works when the table allows other scopes
// [TIP] code lines 9-9: Then check Application Cross-Scope Access

const inc = new GlideRecord('incident');
inc.addQuery('active', true);
inc.addQuery('priority', 1);
inc.query();
let count = 0;
while (inc.next()) {
  count++;
}
gs.info(`Open P1 incidents: ${count}`);
