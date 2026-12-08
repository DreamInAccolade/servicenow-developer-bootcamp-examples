// Lecture 5.2: current, previous and recursion
// Example: Detect a reassignment
// Where: Business rule: Track reassignment > table: Request > before, update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 3-3: Let the condition check 'changes' for you
// [Key Idea] lines 4-5: previous holds the old value, current the new one
// [Key Idea] lines 7-8: Before rule: just set the field, the save follows

(function executeRule(current, previous /*null when async*/) {

  // Filter Conditions: Assigned to changes
  const from = previous.assigned_to.getDisplayValue() || 'nobody';
  const to = current.assigned_to.getDisplayValue() || 'nobody';

  current.work_notes = `Reassigned from ${from} to ${to}.`;
  // No counter: task already bumps reassignment_count on group change

})(current, previous);
