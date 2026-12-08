// Lecture 3.1: Where scripts run
// Example: Make a field mandatory
// Where: Client script (onChange) vs Business rule (before)
// Scope: Help Desk Plus (x_hdp)
// [Client] lines 1-4: The user sees it right away
// [Server] lines 6-10: Data from APIs and imports is checked too
// [Key Idea] lines 9-9: setAbortAction stops the save

// Client: instant feedback in the browser
if (newValue == '1') {
  g_form.setMandatory('u_impact_notes', true);
}

// Server: the real guarantee
if (current.priority == 1 && current.u_impact_notes.nil()) {
  gs.addErrorMessage('Impact notes are required for P1');
  current.setAbortAction(true);
}
