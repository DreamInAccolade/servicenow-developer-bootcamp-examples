// Finish on the server
// Where: UI Action: Escalate  (same script, server part)
// [KEY IDEA] code lines 2-5: Priority 1, the VIP group, a clear work note
// [TIP] code lines 6-7: Save, and stay on the record

if (typeof window == 'undefined') {
  current.setValue('priority', 1);
  current.setValue('assignment_group', gs.getProperty('x_hdp.vip.group'));
  var who = current.assigned_to.getDisplayValue();
  current.work_notes = 'Escalated to ' + who;
  current.update();
  action.setRedirectURL(current);
}
