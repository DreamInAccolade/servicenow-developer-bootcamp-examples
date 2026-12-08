# Lecture 10.6: Import sets and transform scripts

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [transform-clean-data-on-the-way-in.js](transform-clean-data-on-the-way-in.js) | Clean data on the way in | Transform map: Assets CSV > field map + onBefore |

### Clean data on the way in

- **Key Idea:** Clean the coalesce key in its field map
- **Best Practice:** ignore = true skips the row, and log says why
- **Key Idea:** target is the record being written

The sample file for this lecture is [resources/assets.csv](../../resources/assets.csv).
