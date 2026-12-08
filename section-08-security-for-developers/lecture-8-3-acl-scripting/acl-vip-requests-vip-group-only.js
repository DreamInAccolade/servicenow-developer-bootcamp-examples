// Lecture 8.3: ACL scripting
// Example: VIP requests: VIP group only
// Where: ACL: x_hdp_request > write > x_hdp.agent, from 8.2
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-4: Normal requests: nothing more to check
// [Key Idea] lines 5-6: Group from a property: a condition can't do this
// [Tip] lines 6-6: isMemberOf works without a query of your own

answer = (function () {
  if (current.getValue('vip') != '1') {
    return true;                       // not VIP: any agent
  }
  const vipGroup = gs.getProperty('x_hdp.vip.group');
  return gs.getUser().isMemberOf(vipGroup);
})();
