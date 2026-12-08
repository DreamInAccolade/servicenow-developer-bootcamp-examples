// Lecture 11.6: Lab: agent page and portal widget
// Where: Widget 'My open requests' > Server script
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).

(function () {
  // TODO: if input.action == 'create', insert a request with GlideRecordSecure
  //       (summary, item, needed_by) and put its number in data.created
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
