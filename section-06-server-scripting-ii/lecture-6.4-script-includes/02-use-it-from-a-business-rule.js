// Use it from a business rule
// Where: Business rule: VIP auto-assign  >  Request  >  before insert  (names simplified)
// [KEY IDEA] code lines 3-5: Inside the same scope, just use the name
// [BEST PRACTICE] code lines 6-6: The rule stays short and readable
// [TIP] code lines 3-3: From another scope: new x_hdp.VipAssignment()

(function executeRule(current, previous /*null when async*/) {

  const va = new VipAssignment();
  current.setValue('assignment_group', va.groupId);
  const agent = va.pickAgent();
  if (agent) current.setValue('assigned_to', agent);

})(current, previous);
