// Lecture 7.5: UI Actions
// Example: The Escalate button
// Where: UI Action: Escalate > Request > Form button
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-2: The Condition decides who sees the button
// [Key Idea] lines 3-5: Server code: current is the record on screen
// [Tip] lines 6-6: Stay on the same record afterwards

// Condition: current.active == true && current.priority != 1
//            && gs.hasRole('x_hdp.agent')
current.setValue('priority', 1);
current.work_notes = 'Escalated by ' + gs.getUserDisplayName();
current.update();
action.setRedirectURL(current);
