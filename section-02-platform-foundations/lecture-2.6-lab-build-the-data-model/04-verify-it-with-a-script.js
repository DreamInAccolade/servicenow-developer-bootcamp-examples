// Verify it with a script
// Where: Scripts - Background  (use your real table names)
// [KEY IDEA] code lines 1-2: Tables are records too, in sys_db_object
// [TIP] code lines 5-5: Dot-walk to the parent table's name
// [CHECK] code lines 6-6: Expect: request extends task, asset extends nothing

var t = new GlideRecord('sys_db_object');
t.addQuery('name', 'IN', 'x_hdp_request,x_hdp_asset');
t.query();
while (t.next()) {
  var parent = t.super_class.name.toString() || 'nothing';
  gs.info(t.getValue('name') + ' extends ' + parent);
}
