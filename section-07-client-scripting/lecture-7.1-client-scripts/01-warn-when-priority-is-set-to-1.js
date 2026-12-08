// Warn when priority is set to 1
// Where: Client script: Priority warning  >  Request  >  onChange: Priority  (names simplified)
// [KEY IDEA] code lines 2-4: Skip the form load and empty values
// [BEST PRACTICE] code lines 5-5: Clear old messages first
// [TIP] code lines 6-9: 1 is the stored value, Critical is the label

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
