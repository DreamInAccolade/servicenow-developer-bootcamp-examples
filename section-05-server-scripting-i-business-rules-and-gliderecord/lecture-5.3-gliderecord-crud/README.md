# Lecture 5.3: GlideRecord CRUD

Code examples shown in this lecture.

## [Query many records](01-query-many-records.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Best Practice:** Filter in the query, never in the loop
- **Tip:** Sort, and only fetch what you need
- **Key Idea:** next() moves to each record in turn

## [get() a single record](02-get-a-single-record.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** get() returns true or false, so always check it
- **Tip:** With one argument, get() looks up a sys_id
- **Best Practice:** Handle the not-found case

## [insert() and update()](03-insert-and-update.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** initialize() starts empty, insert() returns the sys_id
- **Key Idea:** Get the record, change it, then update()
- **Best Practice:** Scripts skip the form, so set mandatory fields

## [Close stale pending requests](04-close-stale-pending-requests.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Pending, and untouched for 14 days
- **Best Practice:** A safety limit while you test
- **Tip:** Each update() runs business rules

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
