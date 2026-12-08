// Make the app configurable
// Where: Script Include  >  scope: Help Desk Plus  (names simplified)
// [BEST PRACTICE] code lines 1-1: Prefixed with the scope, created inside the app
// [KEY IDEA] code lines 2-2: Always give a default, and convert the type
// [TIP] code lines 4-5: An admin changes the limit, no code change

// System property: x_hdp.request.max_open  (integer, default 5)
const max = parseInt(gs.getProperty('x_hdp.request.max_open', '5'), 10);

if (openCount >= max) {
  gs.addErrorMessage(`You already have ${max} open requests.`);
}
