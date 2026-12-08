// Lecture 6.5: Events
// Example: React with a script
// Where: Script Action: VIP work note > event: x_hdp.request.vip_created
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: current and event are ready for you
// [Key Idea] lines 3-3: Read the parameters from the event object
// [Tip] lines 4-5: It runs later, so update() is fine here

// current = the request, event.parm1 = agent sys_id
if (current.isValidRecord()) {
  const who = event.parm1 ? 'agent notified' : 'no agent yet';
  current.work_notes = 'VIP request received: ' + who;
  current.update();
}
