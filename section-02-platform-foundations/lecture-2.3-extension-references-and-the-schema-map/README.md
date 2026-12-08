# Lecture 2.3: Extension, references and the schema map

Code examples shown in this lecture.

## [Query the parent, get the children](01-query-the-parent-get-the-children.js)

- Where to run: Scripts - Background
- **Key Idea:** Querying task also returns incidents, changes...
- **Tip:** sys_class_name tells you the real table
- **Best Practice:** Query the child table to see its own fields

## [Dot-walk through references](02-dot-walk-through-references.js)

- Where to run: Scripts - Background
- **Key Idea:** A reference field stores the sys_id
- **Tip:** The display value is what users see
- **Key Idea:** Follow the reference to any field

## [Don't hard-code sys_ids](03-don-t-hard-code-sys-ids.js)

- Where to run: Business rule (before)
- **Mistake:** Data like groups can get different sys_ids per instance
- **Best Practice:** Change a property, not your code
- **Guard:** Guard against an empty property

## [Limit what users can pick](04-limit-what-users-can-pick.txt)

- Where to run: Dictionary entry  >  Reference qualifier
- **Tip:** Hide inactive users from the list
- **Key Idea:** Reuse a dynamic filter option
- **Key Idea:** Filter based on the current record

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
