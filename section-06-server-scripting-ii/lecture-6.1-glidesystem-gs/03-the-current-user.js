// The current user
// Where: Script Include  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 1-2: sys_id and display name of the logged-in user
// [KEY IDEA] code lines 4-4: hasRole checks roles, including contained ones
// [TIP] code lines 4-4: Admins pass every hasRole check

const userId = gs.getUserID();
const name = gs.getUserDisplayName();

if (gs.hasRole('x_hdp.agent')) {
  gs.info(`${name} is an agent`);
}
