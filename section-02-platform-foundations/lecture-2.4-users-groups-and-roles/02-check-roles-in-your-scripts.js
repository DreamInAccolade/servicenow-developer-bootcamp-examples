// Check roles in your scripts
// Where: Server script  /  Client script
// [KEY IDEA] code lines 1-4: gs.hasRole checks the logged-in user
// [KEY IDEA] code lines 6-9: g_user is the client-side version
// [MISTAKE] code lines 7-8: Hiding a field is not security: use ACLs

// Server side
if (gs.hasRole('x_hdp.agent')) {
  gs.addInfoMessage('Welcome, agent');
}

// Client side
if (g_user.hasRole('x_hdp.manager')) {
  g_form.setDisplay('approval_notes', true);
}
