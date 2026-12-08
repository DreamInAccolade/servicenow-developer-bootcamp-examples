// Lecture 3.6: Lab: your first useful script
// Example: Print a readable report
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Tip] lines 1-3: A lookup object for the labels
// [Key Idea] lines 4-6: Sort the keys, then map each one to a line
// [Best Practice] lines 7-7: One log entry, easy to read and copy

const labels = {
  '1': 'Critical', '2': 'High', '3': 'Moderate', '4': 'Low', '5': 'Planning'
};
const lines = Object.keys(counts).sort().map(p =>
  `${labels[p] || 'Priority ' + p}: ${counts[p]}`
);
gs.info('Open incidents by priority\n' + lines.join('\n'));
