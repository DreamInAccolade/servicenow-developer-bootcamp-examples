// Call it from a business rule
// Where: Business rule: Holiday check  >  Request  >  async, after insert/update  (names simplified)
// [KEY IDEA] code lines 2-4: Message and method by name, fill the variables
// [BEST PRACTICE] code lines 5-9: Check the status before you trust the body
// [KEY IDEA] code lines 10-12: Parse JSON, then act on the result

const day = current.getValue('needed_by');                // yyyy-MM-dd
const r = new sn_ws.RESTMessageV2('x_hdp.Public Holidays', 'get');
r.setStringParameterNoEscape('year', day.substring(0, 4));
r.setStringParameterNoEscape('country', 'GB');
const res = r.execute();
if (res.getStatusCode() != 200) {
  gs.warn('Holiday API returned {0}', res.getStatusCode());
  return;
}
const hit = JSON.parse(res.getBody()).find((h) => h.date == day);
if (hit) { current.work_notes = 'Needed by is a holiday: ' + hit.localName;
  current.update(); }
