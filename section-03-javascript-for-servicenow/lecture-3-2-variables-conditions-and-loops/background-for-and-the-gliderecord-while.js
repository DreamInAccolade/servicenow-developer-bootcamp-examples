// Lecture 3.2: Variables, conditions and loops
// Example: for, and the GlideRecord while
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-4: A classic for loop over an array
// [Key Idea] lines 9-11: next() moves to the next record
// [Best Practice] lines 7-7: Limit results while you experiment

const states = ['New', 'In Progress', 'Resolved'];
for (let i = 0; i < states.length; i++) {
  gs.info(i + ': ' + states[i]);
}

const inc = new GlideRecord('incident');
inc.setLimit(3);
inc.query();
while (inc.next()) {
  gs.info(inc.getValue('number'));
}
