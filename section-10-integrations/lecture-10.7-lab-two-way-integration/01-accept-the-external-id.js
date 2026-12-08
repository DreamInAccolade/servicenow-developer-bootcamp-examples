// Accept the external ID
// Where: Scripted REST resource: POST /requests  (changed lines)  (names simplified)
// [KEY IDEA] code lines 4-7: correlation_id: the other system's ID
// [TIP] code lines 6-6: correlation_display: which system it was
// [BEST PRACTICE] code lines 8-8: The rest of the resource stays the same

  const gr = new GlideRecordSecure('x_hdp_request');
  gr.setValue('short_description', body.summary);
  gr.setValue('needed_by', body.needed_by);
  if (body.external_id) {
    gr.setValue('correlation_id', body.external_id);
    gr.setValue('correlation_display', 'Monitoring');
  }
  const id = gr.insert();
