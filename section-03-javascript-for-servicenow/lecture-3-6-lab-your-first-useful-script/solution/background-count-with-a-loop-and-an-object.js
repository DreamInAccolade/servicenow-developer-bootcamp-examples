// Lecture 3.6: Lab: your first useful script
// Example: Count with a loop and an object
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-1: An empty object will hold one counter per priority
// [Tip] lines 6-6: Remember: a string, like '1'
// [Key Idea] lines 7-7: Start at 0 the first time, then add 1

const counts = {};
const inc = new GlideRecord('incident');
inc.addActiveQuery();
inc.query();
while (inc.next()) {
  const p = inc.getValue('priority');
  counts[p] = (counts[p] || 0) + 1;
}
