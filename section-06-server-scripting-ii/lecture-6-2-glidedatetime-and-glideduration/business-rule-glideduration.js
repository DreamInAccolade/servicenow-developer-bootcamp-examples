// Lecture 6.2: GlideDateTime and GlideDuration
// Example: GlideDuration
// Where: Business rule > Request > before update
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 1-3: subtract(start, end) returns a GlideDuration
// [Tip] lines 5-5: Display value reads like 2 Days 4 Hours
// [Key Idea] lines 6-7: For math, use milliseconds from the date-times

(function executeRule(current, previous /*null when async*/) {

  const opened = new GlideDateTime(current.getValue('opened_at'));
  const now = new GlideDateTime();
  const age = GlideDateTime.subtract(opened, now);

  gs.info(`Open for: ${age.getDisplayValue()}`);
  const ms = now.getNumericValue() - opened.getNumericValue();
  gs.info(`Open for (hours): ${Math.floor(ms / 3600000)}`);

})(current, previous);
