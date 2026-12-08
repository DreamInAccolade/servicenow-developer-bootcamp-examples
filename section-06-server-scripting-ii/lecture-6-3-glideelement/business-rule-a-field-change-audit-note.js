// Lecture 6.3: GlideElement
// Example: A field change audit note
// Where: Business rule > Request > before update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 1-1: The fields we care about
// [Key Idea] lines 4-7: changes(), display values and the field label
// [Best Practice] lines 10-10: One work note, only if something changed

(function executeRule(current, previous /*null when async*/) {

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

})(current, previous);
