// Lecture 3.3: Functions, objects, arrays and JSON
// Example: One record, one object
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 2-7: An object literal: keys and values
// [Best Practice] lines 3-6: Copy values out with getValue
// [Tip] lines 5-5: Display values for people, raw values for logic

function toSummary(gr) {
  return {
    number: gr.getValue('number'),
    priority: priorityLabel(gr.getValue('priority')),
    caller: gr.getDisplayValue('caller_id'),
    opened: gr.getValue('opened_at')
  };
}
