# Lecture 5.5: GlideAggregate

Code examples shown in this lecture.

## [Count open requests](01-count-open-requests.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Filters work just like GlideRecord
- **Key Idea:** Ask for COUNT, the database does the work
- **Tip:** getAggregate() returns the number as a string

## [Open requests per group](02-open-requests-per-group.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** One result row per assignment group
- **Tip:** Sort groups by their count
- **Key Idea:** Read the group's name and its count

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
