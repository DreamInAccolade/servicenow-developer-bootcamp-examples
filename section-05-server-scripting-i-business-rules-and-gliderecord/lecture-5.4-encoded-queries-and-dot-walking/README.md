# Lecture 5.4: Encoded queries and dot-walking

Code examples shown in this lecture.

## [Rebuild a list filter in code](01-rebuild-a-list-filter-in-code.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** ^ means AND, copied straight from the list
- **Tip:** One line replaces three separate conditions
- **Best Practice:** For big tables, count with GlideAggregate

## [addOrCondition()](02-addorcondition.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** VIP OR laptop
- **Key Idea:** Then AND active, for the whole query
- **Tip:** ^OR is how OR looks in an encoded query

## [Reach through references](03-reach-through-references.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Dot-walk inside the query itself
- **Key Idea:** Dot-walk to read fields on referenced records
- **Tip:** No extra GlideRecord, the platform follows it

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
