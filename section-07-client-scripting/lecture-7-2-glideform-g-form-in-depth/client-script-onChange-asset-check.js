// Lecture 7.2: GlideForm (g_form) in depth
// Example: getReference with a callback
// Where: Client script: Asset check > Request > onChange: Asset
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 5-5: Always pass a callback: the call is async
// [Tip] lines 6-6: Values on the record are strings
// [Key Idea] lines 3-3: Clear the old message, every time

function onChange(control, oldValue, newValue, isLoading) {
  if (isLoading) return;
  g_form.hideFieldMsg('asset', true);
  if (!newValue) return;
  g_form.getReference('asset', function (asset) {
    if (asset.in_repair == 'true') {
      g_form.showFieldMsg('asset', 'This asset is in repair.', 'info');
    }
  });
}
