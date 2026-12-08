// A quick self-check script
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-4: Both tables should print OK
// [KEY IDEA] code lines 6-7: The property should print 5, not MISSING
// [TIP] code lines 1-1: Use your real table names from the app

const tables = ['x_hdp_request', 'x_hdp_asset'];
tables.forEach((t) => {
  gs.info(`${t}: ${gs.tableExists(t) ? 'OK' : 'MISSING'}`);
});

const prop = gs.getProperty('x_hdp.request.max_open', 'MISSING');
gs.info(`max_open = ${prop}`);
