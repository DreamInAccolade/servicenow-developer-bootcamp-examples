# Lecture 10.7: Lab: two-way integration

_A monitoring tool opens requests, and hears back when they close_

## Your mission: Three parts

- **Inbound**: POST /requests with external_id
- **Outbound**: On close, call the tool back
- **Import**: Nightly asset file, scheduled
- **Security**: OAuth and an integration user

## Hints: Before you start

- task already has a correlation_id field
- Outbound: async rule, state changes to closed
- REST Message: POST to postman-echo.com/post
- Scheduled Data Import for the nightly file

## How to use this folder

1. Try it yourself first: `starter/` has a stub for each script, with TODOs.
2. Then compare with `solution/` (full code and the steps from the solution video).

## Files

| Starter | Solution | Where it goes |
|---|---|---|
| [starter/scripted-rest-post-requests.js](starter/scripted-rest-post-requests.js) | [solution/scripted-rest-post-requests.js](solution/scripted-rest-post-requests.js) | Scripted REST resource: POST /requests (changed lines) |
| [starter/business-rule-notify-monitoring.js](starter/business-rule-notify-monitoring.js) | [solution/business-rule-notify-monitoring.js](solution/business-rule-notify-monitoring.js) | Business rule: Notify monitoring > Request > async, after update |

The sample file for this lecture is [resources/assets.csv](../../resources/assets.csv).
