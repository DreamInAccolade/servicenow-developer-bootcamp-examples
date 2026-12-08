// Lecture 5.4: Encoded queries and dot-walking
// Example: Reach through references
// Where: Scripts - Background > scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 2-2: Dot-walk inside the query itself
// [Key Idea] lines 5-6: Dot-walk to read fields on referenced records
// [Tip] lines 6-6: No extra GlideRecord, the platform follows it

const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery('active=true^asset.in_repair=true');
req.query();
while (req.next()) {
  const user = req.assigned_to.getDisplayValue() || 'nobody';
  const model = req.asset.model.getDisplayValue();
  gs.info(`${req.getValue('number')}: ${model}, with ${user}`);
}
