# Lecture 5.3: GlideRecord CRUD

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-query-many-records.js](background-query-many-records.js) | Query many records | Scripts - Background > scope: Help Desk Plus |
| [background-get-a-single-record.js](background-get-a-single-record.js) | get() a single record | Scripts - Background > scope: Help Desk Plus |
| [background-insert-and-update.js](background-insert-and-update.js) | insert() and update() | Scripts - Background > scope: Help Desk Plus |
| [background-close-stale-pending-requests.js](background-close-stale-pending-requests.js) | Close stale pending requests | Scripts - Background > scope: Help Desk Plus |

### Query many records

- **Best Practice:** Filter in the query, never in the loop
- **Tip:** Sort, and only fetch what you need
- **Key Idea:** next() moves to each record in turn

### get() a single record

- **Key Idea:** get() returns true or false, so always check it
- **Tip:** With one argument, get() looks up a sys_id
- **Best Practice:** Handle the not-found case

### insert() and update()

- **Key Idea:** initialize() starts empty, insert() returns the sys_id
- **Key Idea:** Get the record, change it, then update()
- **Best Practice:** Scripts skip the form, so set mandatory fields

### Close stale pending requests

- **Key Idea:** Pending, and untouched for 14 days
- **Best Practice:** A safety limit while you test
- **Tip:** Each update() runs business rules
