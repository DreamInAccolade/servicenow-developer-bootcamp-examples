// Reach through references
// Where: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
// [KEY IDEA] code lines 2-2: Dot-walk inside the query itself
// [KEY IDEA] code lines 5-6: Dot-walk to read fields on referenced records
// [TIP] code lines 6-6: No extra GlideRecord, the platform follows it

const req = new GlideRecord('x_hdp_request');
req.addEncodedQuery('active=true^asset.in_repair=true');
req.query();
while (req.next()) {
  const user = req.assigned_to.getDisplayValue() || 'nobody';
  const model = req.asset.model.getDisplayValue();
  gs.info(`${req.getValue('number')}: ${model}, with ${user}`);
}
