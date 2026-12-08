// Lecture 5.3: GlideRecord CRUD
// Example: get() a single record
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: get() returns true or false, so always check it
// [Tip] lines 1-2: With one argument, get() looks up a sys_id
// [Best Practice] lines 4-5: Handle the not-found case

const req = new GlideRecord('x_hdp_request');
if (req.get('number', 'HDP0001001')) {
  gs.info(`Found it, state: ${req.state.getDisplayValue()}`);
} else {
  gs.info('No such request');
}
