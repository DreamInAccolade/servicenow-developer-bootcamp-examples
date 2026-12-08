// Don't hard-code sys_ids
// Where: Business rule (before)
// [MISTAKE] code lines 1-2: Data like groups can get different sys_ids per instance
// [BEST PRACTICE] code lines 4-5: Change a property, not your code
// [GUARD] code lines 6-8: Guard against an empty property

// Avoid: this group may not exist on the next instance
current.assignment_group = 'a715cd759f2002002920bde8132e7018';

// Better: keep the value in a system property
var groupId = gs.getProperty('x_hdp.default_group');
if (groupId) {
  current.assignment_group = groupId;
}
