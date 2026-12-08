// Lecture 4.5: Cross-scope access and properties
// Example: Make the app configurable
// Where: Script Include > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 1-1: Prefixed with the scope, created inside the app
// [Key Idea] lines 2-2: Always give a default, and convert the type
// [Tip] lines 4-5: An admin changes the limit, no code change

// System property: x_hdp.request.max_open  (integer, default 5)
const max = parseInt(gs.getProperty('x_hdp.request.max_open', '5'), 10);

if (openCount >= max) {
  gs.addErrorMessage(`You already have ${max} open requests.`);
}
