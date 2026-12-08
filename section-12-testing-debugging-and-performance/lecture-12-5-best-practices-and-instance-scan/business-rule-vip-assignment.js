// Lecture 12.5: Best practices and Instance Scan
// Example: One small refactor
// Where: Business rule: VIP assignment
// Scope: Help Desk Plus (x_hdp)
// NOTE: the slide shortens names. Real names: Request = x_hdp_request, Asset = x_hdp_asset (scope prefix x_hdp; use your own if it differs).
// [Mistake] lines 1-4: A hard-coded sys_id breaks on the next instance
// [Best Practice] lines 6-7: Comments say why, not what
// [Key Idea] lines 8-9: The Script Include owns the lookup: easy to test

// Before
if (current.vip == true) {
  current.assignment_group = '8a5055c9c61122780043563ef53438e3';
}

// After
// Why: sys_ids differ per instance, so the group lives in a property
const va = new VipAssignment();  // reads x_hdp.vip.group
current.setValue('assignment_group', va.groupId);
