// The Escalate button
// Where: UI Action: Escalate  >  Request  >  Form button  (names simplified)
// [KEY IDEA] code lines 1-2: The Condition decides who sees the button
// [KEY IDEA] code lines 3-5: Server code: current is the record on screen
// [TIP] code lines 6-6: Stay on the same record afterwards

// Condition: current.active == true && current.priority != 1
//            && gs.hasRole('x_hdp.agent')
current.setValue('priority', 1);
current.work_notes = 'Escalated by ' + gs.getUserDisplayName();
current.update();
action.setRedirectURL(current);
