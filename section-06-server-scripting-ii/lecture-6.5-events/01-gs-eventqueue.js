// gs.eventQueue()
// Where: Business rule: VIP alert  >  Request  >  after insert  (names simplified)
// [KEY IDEA] code lines 4-4: Event name, then the record it's about
// [KEY IDEA] code lines 5-6: parm1 and parm2: two strings you choose
// [BEST PRACTICE] code lines 1-1: Fire from an after rule, once the record is saved

// Filter Conditions: VIP is true
(function executeRule(current, previous /*null when async*/) {

  gs.eventQueue('x_hdp.request.vip_created', current,
    current.getValue('assigned_to'),     // parm1
    current.item.getDisplayValue());    // parm2

})(current, previous);
