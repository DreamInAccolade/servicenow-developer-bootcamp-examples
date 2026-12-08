// Lecture 5.6: GlideRecordSecure and performance
// Example: Same query, two results
// Where: Script Include > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-3: Every record, whoever is logged in
// [Key Idea] lines 5-9: Only what the current user's ACLs allow
// [Mistake] lines 7-8: getRowCount() can still count hidden rows

const all = new GlideRecord('x_hdp_request');
all.query();
gs.info(`GlideRecord sees: ${all.getRowCount()}`);

const mine = new GlideRecordSecure('x_hdp_request');
mine.query();
let seen = 0;
while (mine.next()) seen++;  // ACLs are checked row by row
gs.info(`GlideRecordSecure returns: ${seen}`);
