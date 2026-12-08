// Lecture 10.4: Scripted REST APIs
// Example: Create a request
// Where: Scripted REST resource: POST /requests
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 2-4: Validate input, answer 400 when it's wrong
// [Key Idea] lines 5-9: Map your API names to fields, insert, check it worked
// [Key Idea] lines 10-11: 201 Created, with the new number

(function process(request, response) {
  const body = request.body.data;
  if (!body.summary || !body.needed_by)
    return response.setError(new sn_ws_err.BadRequestError('Missing fields'));
  const gr = new GlideRecordSecure('x_hdp_request');
  gr.setValue('short_description', body.summary);
  gr.setValue('needed_by', body.needed_by);
  const id = gr.insert();
  if (!id) return response.setError(new sn_ws_err.BadRequestError('Not created'));
  response.setStatus(201);
  response.setBody({ number: gr.getValue('number'), sys_id: id });
})(request, response);
