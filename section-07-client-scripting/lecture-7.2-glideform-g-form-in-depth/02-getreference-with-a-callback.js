// getReference with a callback
// Where: Client script: Asset check  >  Request  >  onChange: Asset  (names simplified)
// [BEST PRACTICE] code lines 6-6: Always pass a callback: the call is async
// [TIP] code lines 7-7: Values on the record are strings
// [KEY IDEA] code lines 2-2: Clear the old message, every time

function onChange(control, oldValue, newValue, isLoading) {
  g_form.hideFieldMsg('asset', true);
  if (isLoading || !newValue) {
    return;
  }
  g_form.getReference('asset', function (asset) {
    if (asset.in_repair == 'true') {
      g_form.showFieldMsg('asset', 'This asset is in repair.', 'info');
    }
  });
}
