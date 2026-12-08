# Lecture 6.2: GlideDateTime and GlideDuration

Code examples shown in this lecture.

## [Create, add and compare](01-create-add-and-compare.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus
- **Key Idea:** new GlideDateTime() is now; then add to it
- **Key Idea:** Internal UTC value vs the user's local display
- **Tip:** Compare with before(), after() or compareTo()

## [GlideDuration](02-glideduration.js)

- Where to run: Business rule  >  Request  >  before update  (names simplified)
- **Key Idea:** subtract(start, end) returns a GlideDuration
- **Tip:** Display value reads like 2 Days 4 Hours
- **Key Idea:** For math, use milliseconds from the date-times

## [Due in 3 business days](03-due-in-3-business-days.js)

- Where to run: Business rule  >  Request  >  before insert  (names simplified)
- **Key Idea:** Schedule sys_id from a new property, x_hdp.schedule
- **Tip:** 8 to 5 is 9 working hours a day, so 27 hours
- **Key Idea:** add() skips non-working time

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
