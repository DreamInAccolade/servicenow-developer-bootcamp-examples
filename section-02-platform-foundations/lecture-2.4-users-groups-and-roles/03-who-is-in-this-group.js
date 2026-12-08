// Who is in this group?
// Where: Scripts - Background
// [KEY IDEA] code lines 1-1: Memberships live in their own table
// [TIP] code lines 2-2: Dot-walk to filter on the group's name
// [TIP] code lines 8-8: Quick check for the current user

var m = new GlideRecord('sys_user_grmember');
m.addQuery('group.name', 'Help Desk L2');
m.query();
while (m.next()) {
  gs.info(m.user.getDisplayValue());
}

gs.info(gs.getUser().isMemberOf('Help Desk L2'));
