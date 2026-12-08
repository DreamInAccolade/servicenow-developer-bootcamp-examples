// Lecture 7.5: UI Actions
// Example: Check first, then submit
// Where: UI Action: Escalate > Client: true > Onclick: escalate()
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-5: Runs in the browser when clicked
// [Key Idea] lines 6-6: Submits the form with the Action name
// [Tip] lines 8-12: window is undefined only on the server

function escalate() {
  if (!g_form.getValue('work_notes')) {
    g_form.showFieldMsg('work_notes', 'Why escalate? Add a work note.', 'error');
    return false;
  }
  gsftSubmit(null, g_form.getFormElement(), 'x_hdp_escalate');
}
if (typeof window == 'undefined') {
  current.setValue('priority', 1);
  current.update();
  action.setRedirectURL(current);
}
