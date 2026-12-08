// Lecture 6.7: Lab: SLA reminder engine
// Example: Find and fire
// Where: Script Include: SlaReminder (continued)
// Scope: Help Desk Plus (x_hdp)
// NOTE: excerpt. One method of the prototype; the *-complete.js file has it in place.
// [Key Idea] lines 2-4: Active requests that have an agent
// [Best Practice] lines 5-6: Greater or equal, then strictly less: no overlaps
// [Key Idea] lines 8-10: One event per request, return how many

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
