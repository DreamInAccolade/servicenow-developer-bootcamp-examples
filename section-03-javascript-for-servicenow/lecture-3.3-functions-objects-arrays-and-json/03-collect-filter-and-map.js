// Collect, filter and map
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 6-8: push adds each summary to the array
// [KEY IDEA] code lines 9-9: filter keeps only what matches
// [KEY IDEA] code lines 10-10: map turns each item into something new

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
