# Lecture 10.5: Authentication: OAuth first

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [rest-get-a-token-then-call.http](rest-get-a-token-then-call.http) | Get a token, then call | HTTP > OAuth client credentials |

### Get a token, then call

- **Key Idea:** Trade the client ID and secret for a token
- **Tip:** Short-lived: plan to refresh it
- **Key Idea:** Every call carries the bearer token
