// Lecture 7.3: GlideUser (g_user) and g_scratchpad
// Example: Use the scratchpad on load
// Where: Client script: Asset hint > Request > onLoad
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: Already here: no server call, no waiting
// [Tip] lines 3-3: Same hint as last lecture, on load

function onLoad() {
  if (g_scratchpad.assetInRepair) {
    g_form.showFieldMsg('asset', 'This asset is in repair.', 'info');
  }
}
