// Lecture 7.1: Client scripts
// Example: Warn when priority is set to 1
// Where: Client script: Priority warning > Request > onChange: Priority
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-4: Skip the form load and empty values
// [Best Practice] lines 5-5: Clear old messages first
// [Tip] lines 6-9: 1 is the stored value, Critical is the label

function onChange(control, oldValue, newValue, isLoading, isTemplate) {
  if (isLoading || newValue === '') {
    return;
  }
  g_form.hideFieldMsg('priority', true);
  if (newValue == '1') {
    g_form.showFieldMsg('priority',
      'Critical is for outages only. Are you sure?', 'error');
  }
}
