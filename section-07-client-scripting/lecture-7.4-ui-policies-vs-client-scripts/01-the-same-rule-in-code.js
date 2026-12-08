// The same rule, in code
// Where: Client script: VIP description rule  >  Request  >  onChange: VIP  (names simplified)
// [KEY IDEA] code lines 2-2: Also runs on load, so the form starts right
// [TIP] code lines 1-2: Works, but you must handle both directions

function onChange(control, oldValue, newValue, isLoading) {
  g_form.setMandatory('description', newValue == 'true');
}
