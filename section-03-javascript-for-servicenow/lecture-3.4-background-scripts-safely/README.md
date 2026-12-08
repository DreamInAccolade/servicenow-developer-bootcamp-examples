# Lecture 3.4: Background scripts safely

Code examples shown in this lecture.

## [Count before you change](01-count-before-you-change.js)

- Where to run: Scripts - Background  ·  scope: global
- **Tip:** Keep the query in one place
- **Key Idea:** GlideAggregate counts without loading records
- **Mistake:** Expected 5 and got 5,000? Stop right there

## [Dry run, then a small batch](02-dry-run-then-a-small-batch.js)

- Where to run: Scripts - Background  ·  scope: global
- **Best Practice:** Start with DRY_RUN true: it only logs
- **Best Practice:** A small batch first, then the rest
- **Key Idea:** Only runs when DRY_RUN is false

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
