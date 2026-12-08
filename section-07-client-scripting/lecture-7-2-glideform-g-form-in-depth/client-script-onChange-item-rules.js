// Lecture 7.2: GlideForm (g_form) in depth
// Example: A form that adapts
// Where: Client script: Item rules > Request > onChange: Item
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 6-8: Clear the old hint, then add a new one
// [Mistake] lines 9-11: Clear the field before you hide it
// [Key Idea] lines 11-11: A new laptop has no existing asset

function onChange(control, oldValue, newValue, isLoading) {
  if (isLoading) {
    return;
  }
  var isNewLaptop = newValue == 'laptop';
  g_form.hideFieldMsg('needed_by', true);
  if (isNewLaptop) {
    g_form.showFieldMsg('needed_by', 'Allow two days for a new laptop.', 'info');
    g_form.clearValue('asset');
  }
  g_form.setDisplay('asset', !isNewLaptop);
}
