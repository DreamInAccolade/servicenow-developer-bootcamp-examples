// Lecture 6.2: GlideDateTime and GlideDuration
// Example: Due in 3 business days
// Where: Business rule > Request > before insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 1-1: Schedule sys_id from a new property, x_hdp.schedule
// [Tip] lines 3-3: 8 to 5 is 9 working hours a day, so 27 hours
// [Key Idea] lines 5-6: add() skips non-working time

(function executeRule(current, previous /*null when async*/) {

  const schedule = new GlideSchedule(gs.getProperty('x_hdp.schedule'));
  const start = new GlideDateTime();
  const threeDays = new GlideDuration(27 * 60 * 60 * 1000);  // 3 days x 9h

  const due = schedule.add(start, threeDays);
  current.setValue('due_date', due.getValue());

})(current, previous);
