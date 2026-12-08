// Due in 3 business days
// Where: Business rule  >  Request  >  before insert  (names simplified)
// [KEY IDEA] code lines 1-1: Schedule sys_id from a new property, x_hdp.schedule
// [TIP] code lines 3-3: 8 to 5 is 9 working hours a day, so 27 hours
// [KEY IDEA] code lines 5-6: add() skips non-working time

const schedule = new GlideSchedule(gs.getProperty('x_hdp.schedule'));
const start = new GlideDateTime();
const threeDays = new GlideDuration(27 * 60 * 60 * 1000);  // 3 days x 9h

const due = schedule.add(start, threeDays);
current.setValue('due_date', due.getValue());
