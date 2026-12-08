// Lecture 2.2: Tables, fields and the dictionary
// Example: Values versus labels
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Best Practice] lines 2-2: Query choices by their stored value
// [Key Idea] lines 6-6: getValue gives the stored value
// [Key Idea] lines 7-7: getDisplayValue gives the label users see

var inc = new GlideRecord('incident');
inc.addQuery('state', 2);
inc.setLimit(1);
inc.query();
if (inc.next()) {
  gs.info(inc.getValue('state'));         // 2
  gs.info(inc.getDisplayValue('state'));  // In Progress
}
