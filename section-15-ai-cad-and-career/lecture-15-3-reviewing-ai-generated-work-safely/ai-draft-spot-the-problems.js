// Lecture 15.3: Reviewing AI-generated work safely
// Example: Spot the problems
// Where: AI draft: Script Include method
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: excerpt. The slide shows only the start of the script; the *-complete.js file has all of it.
// [Mistake] lines 3-3: GlideRecord in a method callers reach: ACLs skipped
// [Mistake] lines 4-6: Reads every record, filters in a loop
// [Mistake] lines 7-7: Objects, not getValue: fragile output

getOpenForUser: function (userName) {
  const result = [];
  const gr = new GlideRecord('x_hdp_request');
  gr.query();
  while (gr.next()) {
    if (gr.opened_by.user_name == userName && gr.active == true) {
      result.push(gr.number + ' ' + gr.short_description);
    }
  }
  return result;
},
