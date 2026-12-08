# Lecture 5.1: Business rules

Code examples shown in this lecture.

## [VIP requests get priority 1](01-vip-requests-get-priority-1.js)

- Where to run: Business rule: VIP priority  >  table: Request  >  before, insert and update  (names simplified)
- **Key Idea:** current is the record being saved
- **Best Practice:** Filter in the condition builder, not the script
- **Mistake:** Before rule: no current.update() needed

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
