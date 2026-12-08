// Lecture 12.4: Performance
// Example: Count with the database
// Where: Background script: open requests per agent
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 1-6: Every record travels to the script: slow on big tables
// [Best Practice] lines 7-10: GlideAggregate: the database groups and counts
// [Key Idea] lines 11-12: One row per agent, not one per request

// Before: fetches every record, counts in JavaScript
const counts = {};
const gr = new GlideRecord('x_hdp_request');
gr.addActiveQuery(); gr.query();
while (gr.next()) { const a = gr.getValue('assigned_to');
  counts[a] = (counts[a] || 0) + 1; }
// After: one grouped count, done by the database
const ga = new GlideAggregate('x_hdp_request');
ga.addQuery('active', true); ga.addAggregate('COUNT');
ga.groupBy('assigned_to'); ga.query();
while (ga.next()) counts[ga.getValue('assigned_to')] =
  parseInt(ga.getAggregate('COUNT'), 10);
