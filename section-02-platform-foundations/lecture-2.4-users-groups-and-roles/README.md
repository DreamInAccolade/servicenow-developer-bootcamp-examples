# Lecture 2.4: Users, groups and roles

Code examples shown in this lecture.

## [Roles inside roles](01-roles-inside-roles.txt)

- Where to run: Help Desk Plus roles  (names simplified)
- **Key Idea:** A manager automatically gets agent
- **Best Practice:** Build small roles, then combine them
- **Mistake:** Never test your app only as admin

## [Check roles in your scripts](02-check-roles-in-your-scripts.js)

- Where to run: Server script  /  Client script
- **Key Idea:** gs.hasRole checks the logged-in user
- **Key Idea:** g_user is the client-side version
- **Mistake:** Hiding a field is not security: use ACLs

## [Who is in this group?](03-who-is-in-this-group.js)

- Where to run: Scripts - Background
- **Key Idea:** Memberships live in their own table
- **Tip:** Dot-walk to filter on the group's name
- **Tip:** Quick check for the current user

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
