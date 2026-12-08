// Lecture 9.3: Custom actions with script steps
// Example: A Script Include does the work
// Where: Script Include: DueDateCalculator > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 4-6: The schedule from our property, as in 6.2
// [Key Idea] lines 7-8: Same business-hours math, now reusable
// [Best Practice] lines 9-10: No schedule? Fail loudly. Else return the UTC value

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
