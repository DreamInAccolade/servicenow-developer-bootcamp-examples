// Lecture 6.7: Lab: SLA reminder engine
// Example: the complete script (The time window + Find and fire)
// Where: Script Include: SlaReminder
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slides show this script in 2 parts; this file joins them, ready to paste.
// NOTE: real table names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).

var SlaReminder = Class.create();
SlaReminder.prototype = {
  type: 'SlaReminder',
  initialize: function () {},
  remindDueSoon: function () {
    const from = new GlideDateTime();
    from.addSeconds(60 * 60);        // in 1 hour
    const to = new GlideDateTime();
    to.addSeconds(2 * 60 * 60);      // in 2 hours
    return this._fire(from, to);
  },
  _fire: function (from, to) {
    const gr = new GlideRecord('x_hdp_request');
    gr.addActiveQuery();
    gr.addNotNullQuery('assigned_to');
    gr.addQuery('due_date', '>=', from.getValue());
    gr.addQuery('due_date', '<', to.getValue());
    gr.query();
    while (gr.next())
      gs.eventQueue('x_hdp.request.due_soon', gr, gr.getValue('assigned_to'));
    return gr.getRowCount();
  }
};
