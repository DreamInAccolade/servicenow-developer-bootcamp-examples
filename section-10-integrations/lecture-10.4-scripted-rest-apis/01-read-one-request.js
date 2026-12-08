// Read one request
// Where: Scripted REST resource: GET /requests/{number}  (names simplified)
// [BEST PRACTICE] code lines 2-3: GlideRecordSecure: the caller's ACLs apply
// [KEY IDEA] code lines 4-4: A proper 404, not an empty 200
// [KEY IDEA] code lines 7-11: Your JSON, your field names

(function process(request, response) {
  const gr = new GlideRecordSecure('x_hdp_request');
  if (!gr.get('number', request.pathParams.number)) {
    response.setError(new sn_ws_err.NotFoundError('No such request'));
    return;
  }
  response.setBody({
    number: gr.getValue('number'),
    summary: gr.getValue('short_description'),
    state: gr.state.getDisplayValue()
  });
})(request, response);
