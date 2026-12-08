// Detect a reassignment
// Where: Business rule: Track reassignment  >  table: Request  >  before, update  (names simplified)
// [BEST PRACTICE] code lines 3-3: Let the condition check 'changes' for you
// [KEY IDEA] code lines 4-5: previous holds the old value, current the new one
// [KEY IDEA] code lines 7-8: Before rule: just set the field, the save follows

(function executeRule(current, previous /*null when async*/) {

  // Filter Conditions: Assigned to changes
  const from = previous.assigned_to.getDisplayValue() || 'nobody';
  const to = current.assigned_to.getDisplayValue() || 'nobody';

  current.work_notes = `Reassigned from ${from} to ${to}.`;
  // No counter: task already bumps reassignment_count on group change

})(current, previous);
