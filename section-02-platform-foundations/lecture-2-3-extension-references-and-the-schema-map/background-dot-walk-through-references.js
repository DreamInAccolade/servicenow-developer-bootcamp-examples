// Lecture 2.3: Extension, references and the schema map
// Example: Dot-walk through references
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 6-6: A reference field stores the sys_id
// [Tip] lines 7-7: The display value is what users see
// [Key Idea] lines 8-8: Follow the reference to any field

var inc = new GlideRecord('incident');
inc.addNotNullQuery('caller_id');
inc.setLimit(1);
inc.query();
if (inc.next()) {
  gs.info(inc.getValue('caller_id'));          // a sys_id
  gs.info(inc.getDisplayValue('caller_id'));   // the caller's name
  gs.info(inc.caller_id.email.toString());     // dot-walking
}
