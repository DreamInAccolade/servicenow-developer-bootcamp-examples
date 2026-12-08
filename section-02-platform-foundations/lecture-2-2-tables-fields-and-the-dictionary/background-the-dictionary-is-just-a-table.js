// Lecture 2.2: Tables, fields and the dictionary
// Example: The dictionary is just a table
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-2: One dictionary entry per field, on the table that defines it
// [Guard] lines 3-3: Skip the entry that describes the table itself
// [Mistake] lines 5-7: Inherited fields live on the parent, like task

var dict = new GlideRecord('sys_dictionary');
dict.addQuery('name', 'incident');
dict.addNotNullQuery('element');
dict.query();
while (dict.next()) {
  gs.info(dict.getValue('element') + ': ' + dict.getValue('internal_type'));
}
