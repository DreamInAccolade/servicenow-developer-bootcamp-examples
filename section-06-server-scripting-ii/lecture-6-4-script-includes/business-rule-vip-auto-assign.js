// Lecture 6.4: Script Includes
// Example: Use it from a business rule
// Where: Business rule: VIP auto-assign > Request > before insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 3-5: Inside the same scope, just use the name
// [Best Practice] lines 6-6: The rule stays short and readable
// [Tip] lines 3-3: From another scope: new x_hdp.VipAssignment()

(function executeRule(current, previous /*null when async*/) {

  const va = new VipAssignment();
  current.setValue('assignment_group', va.groupId);
  const agent = va.pickAgent();
  if (agent) current.setValue('assigned_to', agent);

})(current, previous);
