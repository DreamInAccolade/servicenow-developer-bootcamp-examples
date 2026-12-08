# Lecture 2.1: Lists, forms and Next Experience

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [type-a-table-not-a-menu.txt](type-a-table-not-a-menu.txt) | Type a table, not a menu | All menu > filter box |
| [your-filter-is-in-the-url.txt](your-filter-is-in-the-url.txt) | Your filter is in the URL | Browser address bar |
| [the-operators-you-ll-use-most.txt](the-operators-you-ll-use-most.txt) | The operators you'll use most | Encoded query cheat sheet |
| [background-reuse-the-query-in-code.js](background-reuse-the-query-in-code.js) | Reuse the query in code | Scripts - Background |

### Type a table, not a menu

- **Tip:** Any table name works, not just incident
- **Key Idea:** Capital letters open a new browser tab
- **Tip:** Jump straight to a blank form

### Your filter is in the URL

- **Key Idea:** table_list.do opens the list for that table
- **Syntax:** The caret ^ means AND
- **Tip:** Sorting is part of the query too

### The operators you'll use most

- **Syntax:** ^ is AND, ^OR is OR
- **Key Idea:** Operators are glued to the field name
- **Syntax:** ^NQ starts a second, separate block

### Reuse the query in code

- **Best Practice:** Right-click the breadcrumb, then Copy query
- **Mistake:** A typo in a field name can return every record
- **Tip:** Limit results while you test
