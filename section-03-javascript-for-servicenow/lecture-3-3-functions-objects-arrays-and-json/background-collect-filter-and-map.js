// Lecture 3.3: Functions, objects, arrays and JSON
// Example: Collect, filter and map
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 6-8: push adds each summary to the array
// [Key Idea] lines 9-9: filter keeps only what matches
// [Key Idea] lines 10-10: map turns each item into something new

const list = [];
const inc = new GlideRecord('incident');
inc.addActiveQuery();
inc.setLimit(20);
inc.query();
while (inc.next()) {
  list.push(toSummary(inc));
}
const urgent = list.filter(s => s.priority === 'Critical');
const numbers = urgent.map(s => s.number);
