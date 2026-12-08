// Lecture 5.7: Lab: auto-assign VIP requests
// Example: Find the agents and their load
// Where: Business rule: VIP auto-assign > Request > before insert
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Best Practice] lines 2-3: Group from a property, set on the request
// [Key Idea] lines 5-9: Active members start with a load of zero
// [Best Practice] lines 10-11: No agents? Stop, the group queue has it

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
