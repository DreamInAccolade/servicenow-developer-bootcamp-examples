// Lecture 6.3: GlideElement
// Example: Inside a reference field
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 3-3: Which table the reference points to
// [Key Idea] lines 4-5: Stored value is the sys_id, display is the display field
// [Tip] lines 6-6: nil() for empty references

const req = new GlideRecord('x_hdp_request');
if (req.get('number', 'HDP0001001')) {
  gs.info(req.asset.getReferenceTable());      // x_hdp_asset
  gs.info(req.getValue('asset'));              // the sys_id
  gs.info(req.asset.getDisplayValue());        // e.g. its serial number
  gs.info(req.asset.nil() ? 'no asset' : 'has asset');
}
