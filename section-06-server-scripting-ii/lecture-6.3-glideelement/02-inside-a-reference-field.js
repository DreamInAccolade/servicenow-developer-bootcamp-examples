// Inside a reference field
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 3-3: Which table the reference points to
// [KEY IDEA] code lines 4-5: Stored value is the sys_id, display is the display field
// [TIP] code lines 6-6: nil() for empty references

const req = new GlideRecord('x_hdp_request');
if (req.get('number', 'HDP0001001')) {
  gs.info(req.asset.getReferenceTable());      // x_hdp_asset
  gs.info(req.getValue('asset'));              // the sys_id
  gs.info(req.asset.getDisplayValue());        // e.g. its serial number
  gs.info(req.asset.nil() ? 'no asset' : 'has asset');
}
