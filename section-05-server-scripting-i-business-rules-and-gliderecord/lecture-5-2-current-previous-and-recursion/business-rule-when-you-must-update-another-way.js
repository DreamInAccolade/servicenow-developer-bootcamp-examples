// Lecture 5.2: current, previous and recursion
// Example: When you must update another way
// Where: Business rule > after, update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 1-2: Need to change this record? Use a before rule
// [Key Idea] lines 7-8: Get the related record, and check it exists
// [Best Practice] lines 9-10: Updating another record in an after rule is fine

// Wrong: changes the current record in an after rule
// current.state = 3;  current.update();

// Right: change the current record in a BEFORE rule instead.
// Right: in an after rule, update OTHER records
// Filter Conditions: Asset changes  AND  Asset is not empty
const asset = current.asset.getRefRecord();
if (asset.isValidRecord()) {
  asset.setValue('in_repair', true);
  asset.update();
}
