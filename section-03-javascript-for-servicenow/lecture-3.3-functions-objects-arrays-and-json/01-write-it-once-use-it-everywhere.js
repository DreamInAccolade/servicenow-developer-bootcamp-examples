// Write it once, use it everywhere
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 1-4: A function takes input and returns a result
// [TIP] code lines 2-3: An object as a lookup beats a long switch
// [KEY IDEA] code lines 6-6: Arrow functions: short and modern

function priorityLabel(p) {
  const labels = { '1': 'Critical', '2': 'High', '3': 'Moderate', '4': 'Low' };
  return labels[p] || 'Other';
}

const short = (text) => text.length > 30 ? text.slice(0, 30) + '...' : text;

gs.info(priorityLabel('1'));            // Critical
gs.info(short('Laptop will not start after the update'));
