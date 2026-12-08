# Lecture 7.2: GlideForm (g_form) in depth

Code examples shown in this lecture.

## [A form that adapts](01-a-form-that-adapts.js)

- Where to run: Client script: Item rules  >  Request  >  onChange: Item  (names simplified)
- **Key Idea:** Clear the old hint, then add a new one
- **Mistake:** Clear the field before you hide it
- **Key Idea:** A new laptop has no existing asset

## [getReference with a callback](02-getreference-with-a-callback.js)

- Where to run: Client script: Asset check  >  Request  >  onChange: Asset  (names simplified)
- **Best Practice:** Always pass a callback: the call is async
- **Tip:** Values on the record are strings
- **Key Idea:** Clear the old message, every time

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
