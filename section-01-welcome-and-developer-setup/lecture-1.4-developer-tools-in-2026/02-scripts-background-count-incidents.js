// Scripts - Background: count incidents
// Where: System Definition > Scripts - Background
// [WHY] code lines 2-3: GlideAggregate counts on the database, not in a loop
// [HOW] code lines 4-5: COUNT grouped by priority: one row per priority
// [MISTAKE] code lines 7-9: Don't loop over every record just to count it

// How many active incidents per priority?
var ga = new GlideAggregate('incident');
ga.addQuery('active', true);
ga.addAggregate('COUNT');
ga.groupBy('priority');
ga.query();
while (ga.next()) {
  gs.info('P' + ga.getValue('priority') + ': ' + ga.getAggregate('COUNT'));
}
