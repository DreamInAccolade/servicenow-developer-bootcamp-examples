// VIP requests: VIP group only
// Where: ACL: x_hdp_request  >  write  >  x_hdp.agent, from 8.2  (names simplified)
// [KEY IDEA] code lines 2-4: Normal requests: nothing more to check
// [KEY IDEA] code lines 5-6: Group from a property: a condition can't do this
// [TIP] code lines 6-6: isMemberOf works without a query of your own

answer = (function () {
  if (current.getValue('vip') != '1') {
    return true;                       // not VIP: any agent
  }
  const vipGroup = gs.getProperty('x_hdp.vip.group');
  return gs.getUser().isMemberOf(vipGroup);
})();
