// Lecture 4.6: Lab: scaffold Help Desk Plus
// Example: A quick self-check script
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-4: Both tables should print OK
// [Key Idea] lines 6-7: The property should print 5, not MISSING
// [Tip] lines 1-1: Use your real table names from the app

const tables = ['x_hdp_request', 'x_hdp_asset'];
tables.forEach((t) => {
  gs.info(`${t}: ${gs.tableExists(t) ? 'OK' : 'MISSING'}`);
});

const prop = gs.getProperty('x_hdp.request.max_open', 'MISSING');
gs.info(`max_open = ${prop}`);
