// Create a request
// Where: Scripted REST resource: POST /requests  (names simplified)
// [BEST PRACTICE] code lines 2-4: Validate input, answer 400 when it's wrong
// [KEY IDEA] code lines 5-9: Map your API names to fields, insert, check it worked
// [KEY IDEA] code lines 10-11: 201 Created, with the new number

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
