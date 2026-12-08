// Lecture 14.3: Server logic and flows
// Example: The rule calls, the Script Include works
// Where: Business rule: VIP auto-assign > Request > before insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Tip] lines 2-2: Link the code to the user story
// [Best Practice] lines 3-4: Config comes from a property, via the Script Include
// [Key Idea] lines 5-6: The hard logic lives in one testable place

(function executeRule(current, previous) {
  // Why: VIP requests skip the queue (story: manager, VIPs first)
  const va = new VipAssignment();
  current.setValue('assignment_group', va.groupId);
  const agent = va.pickAgent();
  if (agent) current.setValue('assigned_to', agent);
})(current, previous);
