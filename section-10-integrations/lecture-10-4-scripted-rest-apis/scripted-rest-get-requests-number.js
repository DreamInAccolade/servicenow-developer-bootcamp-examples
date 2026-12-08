// Lecture 10.4: Scripted REST APIs
// Example: Read one request
// Where: Scripted REST resource: GET /requests/{number}
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 2-3: GlideRecordSecure: the caller's ACLs apply
// [Key Idea] lines 4-4: A proper 404, not an empty 200
// [Key Idea] lines 7-11: Your JSON, your field names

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
