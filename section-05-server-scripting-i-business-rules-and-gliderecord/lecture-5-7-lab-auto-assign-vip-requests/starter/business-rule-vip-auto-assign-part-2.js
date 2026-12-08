// Lecture 5.7: Lab: auto-assign VIP requests
// Example: Count and assign
// Where: Business rule: VIP auto-assign (continued)
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-6: One query: open requests per agent
// [Key Idea] lines 7-9: Overwrite the zeros with real counts
// [Best Practice] lines 10-11: Lowest load wins, no update() needed

(function executeRule(current, previous /*null when async*/) {
  // TODO: One query: open requests per agent
  // TODO: Overwrite the zeros with real counts
  // TODO: Lowest load wins, no update() needed
})(current, previous);
