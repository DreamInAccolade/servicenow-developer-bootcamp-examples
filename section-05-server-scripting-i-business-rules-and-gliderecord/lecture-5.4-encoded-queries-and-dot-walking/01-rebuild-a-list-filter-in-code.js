// Rebuild a list filter in code
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-1: ^ means AND, copied straight from the list
// [TIP] code lines 3-3: One line replaces three separate conditions
// [BEST PRACTICE] code lines 5-5: For big tables, count with GlideAggregate

const q = 'active=true^priority<=2^assigned_toISEMPTY';
const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery(q);
req.query();
gs.info(`Unassigned urgent requests: ${req.getRowCount()}`);
