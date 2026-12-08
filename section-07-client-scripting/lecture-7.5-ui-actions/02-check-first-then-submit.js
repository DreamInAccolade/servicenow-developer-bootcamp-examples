// Check first, then submit
// Where: UI Action: Escalate  >  Client: true  >  Onclick: escalate()  (names simplified)
// [KEY IDEA] code lines 1-5: Runs in the browser when clicked
// [KEY IDEA] code lines 6-6: Submits the form with the Action name
// [TIP] code lines 8-12: window is undefined only on the server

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
