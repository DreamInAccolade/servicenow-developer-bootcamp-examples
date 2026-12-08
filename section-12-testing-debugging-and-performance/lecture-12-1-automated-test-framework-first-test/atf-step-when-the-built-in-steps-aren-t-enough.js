// Lecture 12.1: Automated Test Framework: first test
// Example: When the built-in steps aren't enough
// Where: ATF step: Run Server Side Script
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-3: steps(...).record_id: the record an earlier step created
// [Best Practice] lines 4-4: Read the group from the property, never a sys_id
// [Key Idea] lines 5-9: assertEqual: a clear name, expected, actual

(function (outputs, steps, params, stepResult, assertEqual) {
  const req = new GlideRecord('x_hdp_request');
  req.get(steps('<insert step sys_id>').record_id);
  const vipGroup = gs.getProperty('x_hdp.vip.group');
  assertEqual({
    name: 'VIP request goes to the VIP group',
    shouldbe: vipGroup,
    value: req.getValue('assignment_group')
  });
})(outputs, steps, params, stepResult, assertEqual);
