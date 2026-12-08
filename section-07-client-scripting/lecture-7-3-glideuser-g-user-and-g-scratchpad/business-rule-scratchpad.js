// Lecture 7.3: GlideUser (g_user) and g_scratchpad
// Example: Data from the server, at load
// Where: Business rule: Scratchpad > Request > display
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 3-3: A display rule runs on the server, before the form is sent
// [Best Practice] lines 4-4: Only send what the browser needs
// [Tip] lines 1-1: When: display. Not before, not after

(function executeRule(current, previous /*null when async*/) {

  g_scratchpad.assetInRepair = current.asset.in_repair == true;
  g_scratchpad.maxOpen = gs.getProperty('x_hdp.request.max_open', '5');

})(current, previous);
