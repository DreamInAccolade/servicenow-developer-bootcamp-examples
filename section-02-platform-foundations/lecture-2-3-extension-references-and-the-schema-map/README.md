# Lecture 2.3: Extension, references and the schema map

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-query-the-parent-get-the-children.js](background-query-the-parent-get-the-children.js) | Query the parent, get the children | Scripts - Background |
| [background-dot-walk-through-references.js](background-dot-walk-through-references.js) | Dot-walk through references | Scripts - Background |
| [business-rule-don-t-hard-code-sys-ids.js](business-rule-don-t-hard-code-sys-ids.js) | Don't hard-code sys_ids | Business rule (before) |
| [limit-what-users-can-pick.txt](limit-what-users-can-pick.txt) | Limit what users can pick | Dictionary entry > Reference qualifier |

### Query the parent, get the children

- **Key Idea:** Querying task also returns incidents, changes...
- **Tip:** sys_class_name tells you the real table
- **Best Practice:** Query the child table to see its own fields

### Dot-walk through references

- **Key Idea:** A reference field stores the sys_id
- **Tip:** The display value is what users see
- **Key Idea:** Follow the reference to any field

### Don't hard-code sys_ids

- **Mistake:** Data like groups can get different sys_ids per instance
- **Best Practice:** Change a property, not your code
- **Guard:** Guard against an empty property

### Limit what users can pick

- **Tip:** Hide inactive users from the list
- **Key Idea:** Reuse a dynamic filter option
- **Key Idea:** Filter based on the current record
