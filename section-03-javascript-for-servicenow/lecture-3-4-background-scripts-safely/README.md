# Lecture 3.4: Background scripts safely

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-count-before-you-change.js](background-count-before-you-change.js) | Count before you change | Scripts - Background | scope: global |
| [background-dry-run-then-a-small-batch.js](background-dry-run-then-a-small-batch.js) | Dry run, then a small batch | Scripts - Background | scope: global |

### Count before you change

- **Tip:** Keep the query in one place
- **Key Idea:** GlideAggregate counts without loading records
- **Mistake:** Expected 5 and got 5,000? Stop right there

### Dry run, then a small batch

- **Best Practice:** Start with DRY_RUN true: it only logs
- **Best Practice:** A small batch first, then the rest
- **Key Idea:** Only runs when DRY_RUN is false
