// Find the agents and their load
// Where: Business rule: VIP auto-assign  >  Request  >  before insert  (names simplified)
// [BEST PRACTICE] code lines 2-3: Group from a property, set on the request
// [KEY IDEA] code lines 5-9: Active members start with a load of zero
// [BEST PRACTICE] code lines 10-11: No agents? Stop, the group queue has it

// Filter Conditions: VIP is true  AND  Assigned to is empty
const groupId = gs.getProperty('x_hdp.vip.group');
current.setValue('assignment_group', groupId);
const load = {};
const m = new GlideRecord('sys_user_grmember');
m.addQuery('group', groupId);
m.addQuery('user.active', true);
m.query();
while (m.next()) load[m.getValue('user')] = 0;
const agents = Object.keys(load);
if (agents.length === 0) return;  // stays in the group queue
