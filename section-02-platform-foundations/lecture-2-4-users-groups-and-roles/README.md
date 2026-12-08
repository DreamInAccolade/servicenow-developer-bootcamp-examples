# Lecture 2.4: Users, groups and roles

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [roles-inside-roles.txt](roles-inside-roles.txt) | Roles inside roles | Help Desk Plus roles |
| [check-roles-in-your-scripts.js](check-roles-in-your-scripts.js) | Check roles in your scripts | Server script / Client script |
| [background-who-is-in-this-group.js](background-who-is-in-this-group.js) | Who is in this group? | Scripts - Background |

### Roles inside roles

- **Key Idea:** A manager automatically gets agent
- **Best Practice:** Build small roles, then combine them
- **Mistake:** Never test your app only as admin

### Check roles in your scripts

- **Key Idea:** gs.hasRole checks the logged-in user
- **Key Idea:** g_user is the client-side version
- **Mistake:** Hiding a field is not security: use ACLs

### Who is in this group?

- **Key Idea:** Memberships live in their own table
- **Tip:** Dot-walk to filter on the group's name
- **Tip:** Quick check for the current user
