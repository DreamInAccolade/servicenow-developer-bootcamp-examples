// Same query, two results
// Where: Script Include  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-3: Every record, whoever is logged in
// [KEY IDEA] code lines 5-9: Only what the current user's ACLs allow
// [MISTAKE] code lines 7-8: getRowCount() can still count hidden rows

const all = new GlideRecord('x_hdp_request');
all.query();
gs.info(`GlideRecord sees: ${all.getRowCount()}`);

const mine = new GlideRecordSecure('x_hdp_request');
mine.query();
let seen = 0;
while (mine.next()) seen++;  // ACLs are checked row by row
gs.info(`GlideRecordSecure returns: ${seen}`);
