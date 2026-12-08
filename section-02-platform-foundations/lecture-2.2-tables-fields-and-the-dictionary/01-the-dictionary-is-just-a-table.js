// The dictionary is just a table
// Where: Scripts - Background
// [KEY IDEA] code lines 1-2: One dictionary entry per field, on the table that defines it
// [GUARD] code lines 3-3: Skip the entry that describes the table itself
// [MISTAKE] code lines 5-7: Inherited fields live on the parent, like task

var dict = new GlideRecord('sys_dictionary');
dict.addQuery('name', 'incident');
dict.addNotNullQuery('element');
dict.query();
while (dict.next()) {
  gs.info(dict.getValue('element') + ': ' + dict.getValue('internal_type'));
}
