# Lecture 5.6: GlideRecordSecure and performance

Code examples shown in this lecture.

## [Same query, two results](01-same-query-two-results.js)

- Where to run: Script Include  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Every record, whoever is logged in
- **Key Idea:** Only what the current user's ACLs allow
- **Mistake:** getRowCount() can still count hidden rows

## [Nested queries vs one query](02-nested-queries-vs-one-query.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Mistake:** A query per loop: 1,000 requests means 1,001 queries
- **Best Practice:** Filter on the related record in the same query
- **Tip:** Dot-walk to read, only for rows you need

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
