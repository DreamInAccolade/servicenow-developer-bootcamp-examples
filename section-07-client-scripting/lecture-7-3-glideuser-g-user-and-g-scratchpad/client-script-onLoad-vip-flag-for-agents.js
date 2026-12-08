// Lecture 7.3: GlideUser (g_user) and g_scratchpad
// Example: Show the VIP flag to agents only
// Where: Client script: VIP flag for agents > Request > onLoad
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: Agents and managers, since manager contains agent
// [Mistake] lines 3-3: Hidden is not secure: ACLs come in section 8
// [Tip] lines 4-5: A hint only agents will ever see

function onLoad() {
  var isAgent = g_user.hasRole('x_hdp.agent');
  g_form.setDisplay('vip', isAgent);
  if (isAgent && g_form.getValue('vip') == 'true') {
    g_form.showFieldMsg('vip', 'VIP: answer within one hour.', 'info');
  }
}
