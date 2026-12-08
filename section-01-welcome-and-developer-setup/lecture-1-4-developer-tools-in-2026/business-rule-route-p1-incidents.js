// Lecture 1.4: Developer tools in 2026
// Example: A business rule in Studio
// Where: Business rule: Route P1 incidents (before insert)
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-1: current is the record being saved
// [Guard] lines 2-2: Only act when the field is really empty
// [Mistake] lines 3-4: Before rules never need current.update()

(function executeRule(current, previous) {
  if (current.priority == 1 && current.assignment_group.nil()) {
    current.assignment_group.setDisplayValue('Service Desk');
    gs.addInfoMessage('P1 routed to the Service Desk');
  }
})(current, previous);
