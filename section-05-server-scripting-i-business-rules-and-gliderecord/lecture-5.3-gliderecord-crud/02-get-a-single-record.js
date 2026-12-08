// get() a single record
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 2-2: get() returns true or false, so always check it
// [TIP] code lines 1-2: With one argument, get() looks up a sys_id
// [BEST PRACTICE] code lines 4-5: Handle the not-found case

const req = new GlideRecord('x_hdp_request');
if (req.get('number', 'HDP0001001')) {
  gs.info(`Found it, state: ${req.state.getDisplayValue()}`);
} else {
  gs.info('No such request');
}
