# Lecture 5.2: current, previous and recursion

Code examples shown in this lecture.

## [Detect a reassignment](01-detect-a-reassignment.js)

- Where to run: Business rule: Track reassignment  >  table: Request  >  before, update  (names simplified)
- **Best Practice:** Let the condition check 'changes' for you
- **Key Idea:** previous holds the old value, current the new one
- **Key Idea:** Before rule: just set the field, the save follows

## [When you must update another way](02-when-you-must-update-another-way.js)

- Where to run: Business rule  >  after, update  (names simplified)
- **Mistake:** Need to change this record? Use a before rule
- **Key Idea:** Get the related record, and check it exists
- **Best Practice:** Updating another record in an after rule is fine

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
