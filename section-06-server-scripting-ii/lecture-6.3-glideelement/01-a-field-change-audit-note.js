// A field change audit note
// Where: Business rule  >  Request  >  before update  (names simplified)
// [KEY IDEA] code lines 1-1: The fields we care about
// [KEY IDEA] code lines 4-7: changes(), display values and the field label
// [BEST PRACTICE] code lines 10-10: One work note, only if something changed

const watched = ['priority', 'needed_by', 'asset'];
const notes = [];
watched.forEach((f) => {
  if (current[f].changes()) {
    const was = previous[f].getDisplayValue() || 'empty';
    const now = current[f].getDisplayValue() || 'empty';
    notes.push(`${current[f].getLabel()}: ${was} -> ${now}`);
  }
});
if (notes.length) current.work_notes = notes.join('\n');
