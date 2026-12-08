// Lecture 9.3: Custom actions with script steps
// Example: The script step
// Where: Action: Calculate due date > Script step
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 1-1: inputs and outputs: no current here
// [Best Practice] lines 2-3: Thin step: call the Script Include
// [Tip] lines 3-3: Map step outputs to action outputs

(function execute(inputs, outputs) {
  const calc = new DueDateCalculator();
  outputs.due_date = calc.addBusinessDays(inputs.start, inputs.days);
})(inputs, outputs);
