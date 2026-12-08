// Lecture 4.1: Global vs scoped
// Example: Same job, two scopes
// Where: Global script vs scoped script
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 2-2: gs.log is not available in scoped apps
// [Best Practice] lines 6-6: Use gs.info, gs.warn and gs.error
// [Key Idea] lines 7-7: From another scope, use the full scoped name

// Global
gs.log('Request created', 'HDP');
var util = new RequestUtils();

// Scoped app (x_hdp)
gs.info('Request created');
const util2 = new x_hdp.RequestUtils();
