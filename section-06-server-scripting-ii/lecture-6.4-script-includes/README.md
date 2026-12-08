# Lecture 6.4: Script Includes

Code examples shown in this lecture.

## [A Script Include class](01-a-script-include-class.js)

- Where to run: Script Include: VipAssignment  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Class.create() and a prototype: the classic pattern
- **Key Idea:** initialize() runs when you call new
- **Tip:** type must match the Script Include name

## [Use it from a business rule](02-use-it-from-a-business-rule.js)

- Where to run: Business rule: VIP auto-assign  >  Request  >  before insert  (names simplified)
- **Key Idea:** Inside the same scope, just use the name
- **Best Practice:** The rule stays short and readable
- **Tip:** From another scope: new x_hdp.VipAssignment()

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
