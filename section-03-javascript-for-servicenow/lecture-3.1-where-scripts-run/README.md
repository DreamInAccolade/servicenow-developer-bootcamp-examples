# Lecture 3.1: Where scripts run

Code examples shown in this lecture.

## [Make a field mandatory](01-make-a-field-mandatory.js)

- Where to run: Client script (onChange)  vs  Business rule (before)
- **Client:** The user sees it right away
- **Server:** Data from APIs and imports is checked too
- **Key Idea:** setAbortAction stops the save

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
