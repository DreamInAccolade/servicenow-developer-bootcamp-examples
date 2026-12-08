// Lecture 12.6: Lab: test suite for the app
// Example: Test the due date calculator
// Where: ATF step: Run Server Side Script
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-6: A fixed Friday, in your time zone, plus one day
// [Key Idea] lines 7-9: Expect Monday, read back in the same zone
// [Best Practice] lines 1-10: Pure logic, no records: fast and reliable

(function (outputs, steps, params, stepResult, assertEqual) {
  // Fri 10:00 + 1 business day = Mon 10:00 (8-5 weekdays schedule)
  const start = new GlideDateTime();
  start.setDisplayValueInternal('2026-12-04 10:00:00'); // my time zone
  const due = new GlideDateTime(
    new DueDateCalculator().addBusinessDays(start.getValue(), 1));
  assertEqual({ name: 'Skips the weekend',
    shouldbe: '2026-12-07 10:00:00',
    value: due.getDisplayValueInternal() });
})(outputs, steps, params, stepResult, assertEqual);
