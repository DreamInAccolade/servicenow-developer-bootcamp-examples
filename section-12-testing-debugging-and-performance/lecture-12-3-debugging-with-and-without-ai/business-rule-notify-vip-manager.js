// Lecture 12.3: Debugging, with and without AI
// Example: Why does this rule never fire?
// Where: Business rule: Notify VIP manager (the bug)
// Scope: Help Desk Plus (x_hdp)
// [Mistake] lines 1-4: getValue on a boolean returns '1' or '0'
// [Key Idea] lines 6-8: Compare to '1', or use current.vip == true
// [Tip] lines 2-2: A log line here would have shown '1' in seconds

// Before
if (current.getValue('vip') === 'true') {
  gs.eventQueue('x_hdp.request.vip_created', current);
}

// After
if (current.getValue('vip') === '1') {
  gs.eventQueue('x_hdp.request.vip_created', current);
}
