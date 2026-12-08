// insert() and update()
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 2-6: initialize() starts empty, insert() returns the sys_id
// [KEY IDEA] code lines 8-10: Get the record, change it, then update()
// [BEST PRACTICE] code lines 4-5: Scripts skip the form, so set mandatory fields

const req = new GlideRecord('x_hdp_request');
req.initialize();
req.setValue('short_description', 'New laptop for onboarding');
req.setValue('item', 'laptop');
req.setValue('needed_by', '2027-01-15');
const id = req.insert();

if (req.get(id)) {
  req.setValue('priority', 2);
  req.update();
}
