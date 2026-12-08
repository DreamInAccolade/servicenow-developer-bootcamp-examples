// Lecture 6.1: GlideSystem (gs)
// Example: The current user
// Where: Script Include > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-2: sys_id and display name of the logged-in user
// [Key Idea] lines 4-4: hasRole checks roles, including contained ones
// [Tip] lines 4-4: Admins pass every hasRole check

const userId = gs.getUserID();
const name = gs.getUserDisplayName();

if (gs.hasRole('x_hdp.agent')) {
  gs.info(`${name} is an agent`);
}
