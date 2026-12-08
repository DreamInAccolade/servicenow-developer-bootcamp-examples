// Lecture 7.8: Lab: Escalate with GlideAjax
// Example: Finish on the server
// Where: UI Action: Escalate (same script, server part)
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 2-5: Priority 1, the VIP group, a clear work note
// [Tip] lines 6-7: Save, and stay on the record

if (typeof window == 'undefined') {
  current.setValue('priority', 1);
  current.setValue('assignment_group', gs.getProperty('x_hdp.vip.group'));
  var who = current.assigned_to.getDisplayValue();
  current.work_notes = 'Escalated to ' + who;
  current.update();
  action.setRedirectURL(current);
}
