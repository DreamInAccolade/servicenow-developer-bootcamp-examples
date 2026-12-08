// Lecture 2.1: Lists, forms and Next Experience
// Example: Reuse the query in code
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Best Practice] lines 2-2: Right-click the breadcrumb, then Copy query
// [Mistake] lines 2-2: A typo in a field name can return every record
// [Tip] lines 4-8: Limit results while you test

var gr = new GlideRecord('incident');
gr.addEncodedQuery('active=true^priority=1^assigned_toISEMPTY');
gr.orderByDesc('sys_created_on');
gr.setLimit(10);
gr.query();
while (gr.next()) {
  gs.info(gr.getValue('number') + ': ' + gr.getValue('short_description'));
}
