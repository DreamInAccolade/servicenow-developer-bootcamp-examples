// Use the scratchpad on load
// Where: Client script: Asset hint  >  Request  >  onLoad  (names simplified)
// [KEY IDEA] code lines 2-2: Already here: no server call, no waiting
// [TIP] code lines 3-3: Same hint as last lecture, on load

function onLoad() {
  if (g_scratchpad.assetInRepair) {
    g_form.showFieldMsg('asset', 'This asset is in repair.', 'info');
  }
}
