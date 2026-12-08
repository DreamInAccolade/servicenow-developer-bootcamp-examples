// Data from the server, at load
// Where: Business rule: Scratchpad  >  Request  >  display  (names simplified)
// [KEY IDEA] code lines 3-3: A display rule runs on the server, before the form is sent
// [BEST PRACTICE] code lines 4-4: Only send what the browser needs
// [TIP] code lines 1-1: When: display. Not before, not after

(function executeRule(current, previous /*null when async*/) {

  g_scratchpad.assetInRepair = current.asset.in_repair == true;
  g_scratchpad.maxOpen = gs.getProperty('x_hdp.request.max_open', '5');

})(current, previous);
