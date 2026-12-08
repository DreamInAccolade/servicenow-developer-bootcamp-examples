// Lecture 5.4: Encoded queries and dot-walking
// Example: Rebuild a list filter in code
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: ^ means AND, copied straight from the list
// [Tip] lines 3-3: One line replaces three separate conditions
// [Best Practice] lines 5-5: For big tables, count with GlideAggregate

const q = 'active=true^priority<=2^assigned_toISEMPTY';
const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery(q);
req.query();
gs.info(`Unassigned urgent requests: ${req.getRowCount()}`);
