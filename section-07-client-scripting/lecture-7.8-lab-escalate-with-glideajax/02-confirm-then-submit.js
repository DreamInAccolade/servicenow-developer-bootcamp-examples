// Confirm, then submit
// Where: UI Action: Escalate  >  Client: true  >  Onclick: escalate()  (names simplified)
// [KEY IDEA] code lines 2-4: Ask the server, wait for the callback
// [KEY IDEA] code lines 6-7: No manager, or the agent says no: stop
// [BEST PRACTICE] code lines 8-9: Set the field, then submit with the Action name

function escalate() {
  var ga = new GlideAjax('x_hdp.RequestAjax');
  ga.addParam('sysparm_name', 'getEscalationManager');
  ga.getXMLAnswer(function (answer) {
    var m = JSON.parse(answer);
    if (!m.id) return g_form.addErrorMessage('No manager on the VIP group.');
    if (!confirm('Escalate to ' + m.name + '?')) return;
    g_form.setValue('assigned_to', m.id, m.name);
    gsftSubmit(null, g_form.getFormElement(), 'x_hdp_escalate');
  });
  return false;
}
