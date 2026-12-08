// Lecture 5.3: GlideRecord CRUD
// Example: insert() and update()
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-6: initialize() starts empty, insert() returns the sys_id
// [Key Idea] lines 8-10: Get the record, change it, then update()
// [Best Practice] lines 4-5: Scripts skip the form, so set mandatory fields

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
