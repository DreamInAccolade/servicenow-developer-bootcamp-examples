// VIP requests get priority 1
// Where: Business rule: VIP priority  >  table: Request  >  before, insert and update  (names simplified)
// [KEY IDEA] code lines 1-1: current is the record being saved
// [BEST PRACTICE] code lines 3-3: Filter in the condition builder, not the script
// [MISTAKE] code lines 4-4: Before rule: no current.update() needed

(function executeRule(current, previous /*null when async*/) {

  // Filter Conditions: VIP is true  AND  Priority is not 1
  current.setValue('priority', 1);
  gs.addInfoMessage('VIP request: priority set to 1.');

})(current, previous);
