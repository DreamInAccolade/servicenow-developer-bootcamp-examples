// Lecture 6.1: GlideSystem (gs)
// Example: Log at the right level
// Where: Business rule > Request
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// NOTE: the slide showed the rule's body; here it is wrapped as the full script field.
// [Key Idea] lines 1-1: debug: only written when verbosity is debug
// [Key Idea] lines 2-3: info for normal events, warn for odd ones
// [Tip] lines 1-2: {0} {1} placeholders keep messages tidy

(function executeRule(current, previous /*null when async*/) {

  gs.debug('Starting VIP assignment for {0}', current.getValue('number'));
  gs.info('Assigned {0} to {1}', current.getValue('number'), agentName);
  gs.warn('VIP group has no active members');
  gs.error('Could not read property x_hdp.vip.group');

})(current, previous);
