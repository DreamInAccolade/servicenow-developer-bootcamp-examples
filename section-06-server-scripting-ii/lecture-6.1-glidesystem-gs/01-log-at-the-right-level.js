// Log at the right level
// Where: Business rule  >  Request  (names simplified)
// [KEY IDEA] code lines 1-1: debug: only written when verbosity is debug
// [KEY IDEA] code lines 2-3: info for normal events, warn for odd ones
// [TIP] code lines 1-2: {0} {1} placeholders keep messages tidy

gs.debug('Starting VIP assignment for {0}', current.getValue('number'));
gs.info('Assigned {0} to {1}', current.getValue('number'), agentName);
gs.warn('VIP group has no active members');
gs.error('Could not read property x_hdp.vip.group');
