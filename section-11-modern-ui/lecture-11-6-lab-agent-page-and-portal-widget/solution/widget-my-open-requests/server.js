// Lecture 11.6: Lab: agent page and portal widget
// Where: Widget 'My open requests' > Server script
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).
// Lab solution: the create block (top of the function) is new; the query is from lecture 11.5.
// [Key Idea] input only exists when the client sends something
// [Best Practice] Secure insert: ACLs and business rules still apply
// [Tip] Same script also refreshes the list

(function () {
  if (input && input.action == 'create') {
    var nr = new GlideRecordSecure('x_hdp_request');
    nr.setValue('short_description', input.summary);
    nr.setValue('item', input.item);
    nr.setValue('needed_by', input.needed_by); // yyyy-MM-dd
    data.created = nr.insert() ? nr.getValue('number') : '';
  }
  data.requests = [];
  var gr = new GlideRecordSecure('x_hdp_request');
  gr.addActiveQuery();
  gr.addQuery('opened_by', gs.getUserID());
  gr.orderByDesc('sys_created_on');
  gr.setLimit(parseInt(options.max_records, 10) || 5);
  gr.query();
  while (gr.next()) data.requests.push({ sys_id: gr.getUniqueValue(),
    number: gr.getValue('number'), summary: gr.getValue('short_description'),
    state: gr.state.getDisplayValue() });
})();
