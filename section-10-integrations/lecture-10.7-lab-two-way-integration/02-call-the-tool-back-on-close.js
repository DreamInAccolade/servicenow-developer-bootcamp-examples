// Call the tool back on close
// Where: Business rule: Notify monitoring  >  Request  >  async, after update  (names simplified)
// [KEY IDEA] code lines 1-1: Only closed requests that came from the tool
// [BEST PRACTICE] code lines 3-9: Timeout, JSON header, then a clean JSON body
// [KEY IDEA] code lines 10-12: Check the status, log failures

// Condition: state changes to 3, 4 or 7 AND correlation_id is not empty
const r = new sn_ws.RESTMessageV2('x_hdp.Monitoring', 'post');
r.setHttpTimeout(10000);
r.setRequestHeader('Content-Type', 'application/json');
r.setRequestBody(JSON.stringify({
  external_id: current.getValue('correlation_id'),
  number: current.getValue('number'),
  state: current.state.getDisplayValue()
}));
const res = r.execute();
if (res.getStatusCode() != 200)
  gs.error('Monitoring callback failed: {0}', res.getStatusCode());
