// Lecture 5.1: Business rules
// Example: VIP requests get priority 1
// Where: Business rule: VIP priority > table: Request > before, insert and update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: current is the record being saved
// [Best Practice] lines 3-3: Filter in the condition builder, not the script
// [Mistake] lines 4-4: Before rule: no current.update() needed

(function executeRule(current, previous /*null when async*/) {

  // Filter Conditions: VIP is true  AND  Priority is not 1
  current.setValue('priority', 1);
  gs.addInfoMessage('VIP request: priority set to 1.');

})(current, previous);
