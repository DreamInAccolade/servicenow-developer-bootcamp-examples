// The script step
// Where: Action: Calculate due date  >  Script step  (names simplified)
// [KEY IDEA] code lines 1-1: inputs and outputs: no current here
// [BEST PRACTICE] code lines 2-3: Thin step: call the Script Include
// [TIP] code lines 3-3: Map step outputs to action outputs

(function execute(inputs, outputs) {
  const calc = new DueDateCalculator();
  outputs.due_date = calc.addBusinessDays(inputs.start, inputs.days);
})(inputs, outputs);
