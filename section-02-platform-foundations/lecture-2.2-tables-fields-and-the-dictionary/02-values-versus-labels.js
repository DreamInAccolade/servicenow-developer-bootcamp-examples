// Values versus labels
// Where: Scripts - Background
// [BEST PRACTICE] code lines 2-2: Query choices by their stored value
// [KEY IDEA] code lines 6-6: getValue gives the stored value
// [KEY IDEA] code lines 7-7: getDisplayValue gives the label users see

var inc = new GlideRecord('incident');
inc.addQuery('state', 2);
inc.setLimit(1);
inc.query();
if (inc.next()) {
  gs.info(inc.getValue('state'));         // 2
  gs.info(inc.getDisplayValue('state'));  // In Progress
}
