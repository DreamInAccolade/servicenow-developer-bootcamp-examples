// One record, one object
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 2-7: An object literal: keys and values
// [BEST PRACTICE] code lines 3-6: Copy values out with getValue
// [TIP] code lines 5-5: Display values for people, raw values for logic

function toSummary(gr) {
  return {
    number: gr.getValue('number'),
    priority: priorityLabel(gr.getValue('priority')),
    caller: gr.getDisplayValue('caller_id'),
    opened: gr.getValue('opened_at')
  };
}
