// if and switch
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [TIP] code lines 3-7: switch is clean when you test one value
// [MISTAKE] code lines 4-5: Forget break, and it falls through
// [KEY IDEA] code lines 8-10: if for everything else

const priority = '2';
let label;
switch (priority) {
  case '1': label = 'Critical'; break;
  case '2': label = 'High'; break;
  default:  label = 'Normal';
}
if (label !== 'Normal') {
  gs.info('Escalate: ' + label);
}
