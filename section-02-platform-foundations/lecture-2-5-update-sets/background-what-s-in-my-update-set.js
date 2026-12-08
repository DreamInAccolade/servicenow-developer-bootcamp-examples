// Lecture 2.5: Update sets
// Example: What's in my update set?
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-2: Every captured change is one record
// [Tip] lines 6-6: type and target name tell you what changed
// [Best Practice] lines 1-7: Check this before you complete the set

var x = new GlideRecord('sys_update_xml');
x.addQuery('update_set.name', 'HDP - Data model');
x.orderBy('type');
x.query();
while (x.next()) {
  gs.info(x.getValue('type') + ' | ' + x.getValue('target_name'));
}
