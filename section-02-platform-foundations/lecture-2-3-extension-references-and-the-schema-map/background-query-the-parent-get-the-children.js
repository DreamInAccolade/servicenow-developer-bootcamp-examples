// Lecture 2.3: Extension, references and the schema map
// Example: Query the parent, get the children
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-1: Querying task also returns incidents, changes...
// [Tip] lines 6-6: sys_class_name tells you the real table
// [Best Practice] lines 1-1: Query the child table to see its own fields

var t = new GlideRecord('task');
t.addActiveQuery();
t.setLimit(5);
t.query();
while (t.next()) {
  gs.info(t.getValue('number') + ' is a ' + t.getValue('sys_class_name'));
}
