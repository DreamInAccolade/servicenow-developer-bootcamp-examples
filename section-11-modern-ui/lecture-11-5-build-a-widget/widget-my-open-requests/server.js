// Lecture 11.5: Build a widget
// Where: Widget 'My open requests' > Server script
// Scope: Help Desk Plus (x_hdp). Service Portal widgets are ES5 (AngularJS 1.x on the client).
// [Key Idea] lines 2-6: Only my active requests, secure, newest first
// [Best Practice] lines 7-7: The limit comes from the widget's options
// [Mistake] lines 9-11: Fill data with plain values: strings, not GlideRecords

(function () {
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
