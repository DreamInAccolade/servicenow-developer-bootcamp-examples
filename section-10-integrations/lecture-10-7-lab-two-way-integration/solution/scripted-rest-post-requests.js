// Lecture 10.7: Lab: two-way integration
// Example: Accept the external ID
// Where: Scripted REST resource: POST /requests (changed lines)
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. Only the changed lines; the rest of the resource is unchanged.
// [Key Idea] lines 4-7: correlation_id: the other system's ID
// [Tip] lines 6-6: correlation_display: which system it was
// [Best Practice] lines 8-8: The rest of the resource stays the same

  const gr = new GlideRecordSecure('x_hdp_request');
  gr.setValue('short_description', body.summary);
  gr.setValue('needed_by', body.needed_by);
  if (body.external_id) {
    gr.setValue('correlation_id', body.external_id);
    gr.setValue('correlation_display', 'Monitoring');
  }
  const id = gr.insert();
