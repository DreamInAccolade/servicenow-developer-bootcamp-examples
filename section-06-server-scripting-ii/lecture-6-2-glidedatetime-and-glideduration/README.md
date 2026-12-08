# Lecture 6.2: GlideDateTime and GlideDuration

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-create-add-and-compare.js](background-create-add-and-compare.js) | Create, add and compare | Scripts - Background > scope: Help Desk Plus |
| [business-rule-glideduration.js](business-rule-glideduration.js) | GlideDuration | Business rule > Request > before update |
| [business-rule-due-in-3-business-days.js](business-rule-due-in-3-business-days.js) | Due in 3 business days | Business rule > Request > before insert |

### Create, add and compare

- **Key Idea:** new GlideDateTime() is now; then add to it
- **Key Idea:** Internal UTC value vs the user's local display
- **Tip:** Compare with before(), after() or compareTo()

### GlideDuration

- **Key Idea:** subtract(start, end) returns a GlideDuration
- **Tip:** Display value reads like 2 Days 4 Hours
- **Key Idea:** For math, use milliseconds from the date-times

### Due in 3 business days

- **Key Idea:** Schedule sys_id from a new property, x_hdp.schedule
- **Tip:** 8 to 5 is 9 working hours a day, so 27 hours
- **Key Idea:** add() skips non-working time
