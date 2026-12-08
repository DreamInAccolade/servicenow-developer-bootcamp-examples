// Strings, not numbers
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 6-6: getValue returns a string, or null if empty
// [MISTAKE] code lines 7-7: Strict compare with a number fails
// [BEST PRACTICE] code lines 8-9: Compare to a string, or convert first

const inc = new GlideRecord('incident');
inc.addQuery('priority', 1);
inc.setLimit(1);
inc.query();
if (inc.next()) {
  const p = inc.getValue('priority');  // '1', a string!
  gs.info(p === 1);                    // false
  gs.info(p === '1');                  // true
  gs.info(parseInt(p, 10) === 1);      // true
}
