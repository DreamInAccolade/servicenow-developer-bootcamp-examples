# Lecture 6.1: GlideSystem (gs)

Code examples shown in this lecture.

## [Log at the right level](01-log-at-the-right-level.js)

- Where to run: Business rule  >  Request  (names simplified)
- **Key Idea:** debug: only written when verbosity is debug
- **Key Idea:** info for normal events, warn for odd ones
- **Tip:** {0} {1} placeholders keep messages tidy

## [Talk to the user](02-talk-to-the-user.js)

- Where to run: Business rule  >  Request  >  before insert  (names simplified)
- **Key Idea:** A blue message at the top of the form
- **Key Idea:** Error message, stop the save, and return
- **Tip:** setAbortAction only works in before rules

## [The current user](03-the-current-user.js)

- Where to run: Script Include  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** sys_id and display name of the logged-in user
- **Key Idea:** hasRole checks roles, including contained ones
- **Tip:** Admins pass every hasRole check

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
