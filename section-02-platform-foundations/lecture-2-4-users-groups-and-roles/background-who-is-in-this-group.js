// Lecture 2.4: Users, groups and roles
// Example: Who is in this group?
// Where: Scripts - Background
// Scope: global is fine (these run on platform tables)
// [Key Idea] lines 1-1: Memberships live in their own table
// [Tip] lines 2-2: Dot-walk to filter on the group's name
// [Tip] lines 8-8: Quick check for the current user

var m = new GlideRecord('sys_user_grmember');
m.addQuery('group.name', 'Help Desk L2');
m.query();
while (m.next()) {
  gs.info(m.user.getDisplayValue());
}

gs.info(gs.getUser().isMemberOf('Help Desk L2'));
