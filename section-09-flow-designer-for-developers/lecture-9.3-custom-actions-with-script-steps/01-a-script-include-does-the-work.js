// A Script Include does the work
// Where: Script Include: DueDateCalculator  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 4-6: The schedule from our property, as in 6.2
// [KEY IDEA] code lines 7-8: Same business-hours math, now reusable
// [BEST PRACTICE] code lines 9-10: No schedule? Fail loudly. Else return the UTC value

var DueDateCalculator = Class.create();
DueDateCalculator.prototype = {
  type: 'DueDateCalculator',
  initialize: function () {
    this.schedule = new GlideSchedule(gs.getProperty('x_hdp.schedule'));
  },
  addBusinessDays: function (start, days) {
    const dur = new GlideDuration(days * 9 * 60 * 60 * 1000);  // 9h days
    if (!this.schedule.isValid()) throw new Error('Check x_hdp.schedule');
    return this.schedule.add(new GlideDateTime(start), dur).getValue();
  }
};
