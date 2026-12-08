// React with a script
// Where: Script Action: VIP work note  >  event: x_hdp.request.vip_created  (names simplified)
// [KEY IDEA] code lines 1-1: current and event are ready for you
// [KEY IDEA] code lines 3-3: Read the parameters from the event object
// [TIP] code lines 4-5: It runs later, so update() is fine here

// current = the request, event.parm1 = agent sys_id
if (current.isValidRecord()) {
  const who = event.parm1 ? 'agent notified' : 'no agent yet';
  current.work_notes = 'VIP request received: ' + who;
  current.update();
}
