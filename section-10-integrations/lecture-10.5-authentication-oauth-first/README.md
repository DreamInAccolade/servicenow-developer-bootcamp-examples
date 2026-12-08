# Lecture 10.5: Authentication: OAuth first

Code examples shown in this lecture.

## [Get a token, then call](01-get-a-token-then-call.txt)

- Where to run: HTTP  >  OAuth client credentials  (values simplified)
- **Key Idea:** Trade the client ID and secret for a token
- **Tip:** Short-lived: plan to refresh it
- **Key Idea:** Every call carries the bearer token

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
