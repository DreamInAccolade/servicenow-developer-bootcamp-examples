// Lecture 7.4: UI policies vs client scripts
// Example: The same rule, in code
// Where: Client script: VIP description rule > Request > onChange: VIP
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: Also runs on load, so the form starts right
// [Tip] lines 1-2: Works, but you must handle both directions

function onChange(control, oldValue, newValue, isLoading) {
  g_form.setMandatory('description', newValue == 'true');
}
