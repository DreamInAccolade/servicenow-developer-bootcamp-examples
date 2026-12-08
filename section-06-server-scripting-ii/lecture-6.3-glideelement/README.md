# Lecture 6.3: GlideElement

Code examples shown in this lecture.

## [A field change audit note](01-a-field-change-audit-note.js)

- Where to run: Business rule  >  Request  >  before update  (names simplified)
- **Key Idea:** The fields we care about
- **Key Idea:** changes(), display values and the field label
- **Best Practice:** One work note, only if something changed

## [Inside a reference field](02-inside-a-reference-field.js)

- Where to run: Scripts - Background  >  scope: Help Desk Plus  (names simplified)
- **Key Idea:** Which table the reference points to
- **Key Idea:** Stored value is the sys_id, display is the display field
- **Tip:** nil() for empty references

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
