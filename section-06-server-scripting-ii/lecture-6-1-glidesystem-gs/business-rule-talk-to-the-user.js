// Lecture 6.1: GlideSystem (gs)
// Example: Talk to the user
// Where: Business rule > Request > before insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 7-7: A blue message at the top of the form
// [Key Idea] lines 1-4: Error message, stop the save, and return
// [Tip] lines 3-3: setAbortAction only works in before rules

(function executeRule(current, previous /*null when async*/) {

  if (!current.getValue('needed_by')) {
    gs.addErrorMessage('Please set a Needed by date.');
    current.setAbortAction(true);
    return;
  }

  gs.addInfoMessage('Request saved. We will be in touch soon.');

})(current, previous);
