// Reuse the query in code
// Where: Scripts - Background
// [BEST PRACTICE] code lines 2-2: Right-click the breadcrumb, then Copy query
// [MISTAKE] code lines 2-2: A typo in a field name can return every record
// [TIP] code lines 4-8: Limit results while you test

var gr = new GlideRecord('incident');
gr.addEncodedQuery('active=true^priority=1^assigned_toISEMPTY');
gr.orderByDesc('sys_created_on');
gr.setLimit(10);
gr.query();
while (gr.next()) {
  gs.info(gr.getValue('number') + ': ' + gr.getValue('short_description'));
}
