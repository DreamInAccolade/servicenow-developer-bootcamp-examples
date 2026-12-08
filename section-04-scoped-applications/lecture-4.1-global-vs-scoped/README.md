# Lecture 4.1: Global vs scoped

Code examples shown in this lecture.

## [Same job, two scopes](01-same-job-two-scopes.js)

- Where to run: Global script  vs  scoped script (names simplified)
- **Mistake:** gs.log is not available in scoped apps
- **Best Practice:** Use gs.info, gs.warn and gs.error
- **Key Idea:** From another scope, use the full scoped name

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
