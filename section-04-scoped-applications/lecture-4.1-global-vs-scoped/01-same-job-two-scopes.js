// Same job, two scopes
// Where: Global script  vs  scoped script (names simplified)
// [MISTAKE] code lines 2-2: gs.log is not available in scoped apps
// [BEST PRACTICE] code lines 6-6: Use gs.info, gs.warn and gs.error
// [KEY IDEA] code lines 7-7: From another scope, use the full scoped name

// Global
gs.log('Request created', 'HDP');
var util = new RequestUtils();

// Scoped app (x_hdp)
gs.info('Request created');
const util2 = new x_hdp.RequestUtils();
