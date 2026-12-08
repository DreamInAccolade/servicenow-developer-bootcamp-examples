// Show the VIP flag to agents only
// Where: Client script: VIP flag for agents  >  Request  >  onLoad  (names simplified)
// [KEY IDEA] code lines 2-2: Agents and managers, since manager contains agent
// [MISTAKE] code lines 3-3: Hidden is not secure: ACLs come in section 8
// [TIP] code lines 4-5: A hint only agents will ever see

function onLoad() {
  var isAgent = g_user.hasRole('x_hdp.agent');
  g_form.setDisplay('vip', isAgent);
  if (isAgent && g_form.getValue('vip') == 'true') {
    g_form.showFieldMsg('vip', 'VIP: answer within one hour.', 'info');
  }
}
