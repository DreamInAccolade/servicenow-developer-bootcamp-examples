// Lecture 9.3: Custom actions with script steps
// Example: The script step
// Where: Action: Calculate due date > Script step
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: inputs and outputs: no current here
// [Best Practice] lines 2-3: Thin step: call the Script Include
// [Tip] lines 3-3: Map step outputs to action outputs
// [Gotcha] line 3: a flow reads a Date/Time string in the time zone of the user it runs as. The Script Include returns UTC, so convert it to local time here, or the due date shifts by your UTC offset (with Run as System user, by the system time zone).

(function execute(inputs, outputs) {
  const due = new DueDateCalculator().addBusinessDays(inputs.start, inputs.days);
  outputs.due_date = new GlideDateTime(due).getDisplayValueInternal(); // flows read local time
})(inputs, outputs);
