// Lecture 6.5: Events
// Example: gs.eventQueue()
// Where: Business rule: VIP alert > Request > after insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Key Idea] lines 4-4: Event name, then the record it's about
// [Key Idea] lines 5-6: parm1 and parm2: two strings you choose
// [Best Practice] lines 1-1: Fire from an after rule, once the record is saved

// Filter Conditions: VIP is true
(function executeRule(current, previous /*null when async*/) {

  gs.eventQueue('x_hdp.request.vip_created', current,
    current.getValue('assigned_to'),     // parm1
    current.item.getDisplayValue());    // parm2

})(current, previous);
