// Find and fire
// Where: Script Include: SlaReminder  (continued)
// [KEY IDEA] code lines 2-4: Active requests that have an agent
// [BEST PRACTICE] code lines 5-6: Greater or equal, then strictly less: no overlaps
// [KEY IDEA] code lines 8-10: One event per request, return how many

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
