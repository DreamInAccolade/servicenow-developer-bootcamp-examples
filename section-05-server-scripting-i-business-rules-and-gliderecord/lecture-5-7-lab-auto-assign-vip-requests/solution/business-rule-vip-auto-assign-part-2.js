// Lecture 5.7: Lab: auto-assign VIP requests
// Example: Count and assign
// Where: Business rule: VIP auto-assign (continued)
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 1-6: One query: open requests per agent
// [Key Idea] lines 7-9: Overwrite the zeros with real counts
// [Best Practice] lines 10-11: Lowest load wins, no update() needed

(function executeRule(current, previous /*null when async*/) {

  const ga = new GlideAggregate('x_hdp_request');
  ga.addQuery('active', true);
  ga.addQuery('assigned_to', 'IN', agents.join(','));
  ga.addAggregate('COUNT');
  ga.groupBy('assigned_to');
  ga.query();
  while (ga.next()) {
    load[ga.getValue('assigned_to')] = parseInt(ga.getAggregate('COUNT'), 10);
  }
  const best = agents.sort((a, b) => load[a] - load[b])[0];
  current.setValue('assigned_to', best);

})(current, previous);
