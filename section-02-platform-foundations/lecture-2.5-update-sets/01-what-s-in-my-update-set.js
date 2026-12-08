// What's in my update set?
// Where: Scripts - Background
// [KEY IDEA] code lines 1-2: Every captured change is one record
// [TIP] code lines 6-6: type and target name tell you what changed
// [BEST PRACTICE] code lines 1-7: Check this before you complete the set

var x = new GlideRecord('sys_update_xml');
x.addQuery('update_set.name', 'HDP - Data model');
x.orderBy('type');
x.query();
while (x.next()) {
  gs.info(x.getValue('type') + ' | ' + x.getValue('target_name'));
}
