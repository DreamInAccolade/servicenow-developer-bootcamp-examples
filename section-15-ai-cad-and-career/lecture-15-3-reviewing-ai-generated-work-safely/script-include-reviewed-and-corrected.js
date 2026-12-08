// Lecture 15.3: Reviewing AI-generated work safely
// Example: Reviewed and corrected
// Where: Script Include method, after review
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. The slide shows only the start of the script; the *-complete.js file has all of it.
// [Best Practice] lines 3-3: GlideRecordSecure: the caller's ACLs apply
// [Best Practice] lines 4-6: Filter in the query, with a limit
// [Key Idea] lines 8-9: Plain values, in a clean structure

getOpenForUser: function (userId) {
  const result = [];
  const gr = new GlideRecordSecure('x_hdp_request');
  gr.addActiveQuery();
  gr.addQuery('opened_by', userId);
  gr.setLimit(50);
  gr.query();
  while (gr.next()) result.push({ number: gr.getValue('number'),
    summary: gr.getValue('short_description') });
  return result;
},
