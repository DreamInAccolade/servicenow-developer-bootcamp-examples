// A form that adapts
// Where: Client script: Item rules  >  Request  >  onChange: Item  (names simplified)
// [KEY IDEA] code lines 6-8: Clear the old hint, then add a new one
// [MISTAKE] code lines 9-11: Clear the field before you hide it
// [KEY IDEA] code lines 11-11: A new laptop has no existing asset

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
