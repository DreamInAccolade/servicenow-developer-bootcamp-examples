// for, and the GlideRecord while
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 1-4: A classic for loop over an array
// [KEY IDEA] code lines 9-11: next() moves to the next record
// [BEST PRACTICE] code lines 7-7: Limit results while you experiment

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
