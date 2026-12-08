// Lecture 2.4: Users, groups and roles
// Example: Check roles in your scripts
// Where: Server script / Client script
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-4: gs.hasRole checks the logged-in user
// [Key Idea] lines 6-9: g_user is the client-side version
// [Mistake] lines 7-8: Hiding a field is not security: use ACLs

// Server side
if (gs.hasRole('x_hdp.agent')) {
  gs.addInfoMessage('Welcome, agent');
}

// Client side
if (g_user.hasRole('x_hdp.manager')) {
  g_form.setDisplay('approval_notes', true);
}
