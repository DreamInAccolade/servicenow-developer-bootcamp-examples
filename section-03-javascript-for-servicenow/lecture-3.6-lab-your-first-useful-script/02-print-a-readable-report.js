// Print a readable report
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [TIP] code lines 1-3: A lookup object for the labels
// [KEY IDEA] code lines 4-6: Sort the keys, then map each one to a line
// [BEST PRACTICE] code lines 7-7: One log entry, easy to read and copy

const labels = {
  '1': 'Critical', '2': 'High', '3': 'Moderate', '4': 'Low', '5': 'Planning'
};
const lines = Object.keys(counts).sort().map(p =>
  `${labels[p] || 'Priority ' + p}: ${counts[p]}`
);
gs.info('Open incidents by priority\n' + lines.join('\n'));
