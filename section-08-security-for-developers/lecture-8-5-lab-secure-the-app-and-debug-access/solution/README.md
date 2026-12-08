# Lecture 8.5: Lab: secure the app and debug access (solution)

## Solution, part 1: The ACL list

- Request: create, read x2, write x2, delete
- Asset: read user, create/write agent
- Asset delete: manager
- vip: read deny unless, query_match, query_range

## Solution, part 2: Debugging the ticket

- **Debug**: As admin: Debug Security on
- **Impersonate**: The requester: list is empty
- **Read**: Read ACL on the table: failed, no role
- _Access Analyzer (Store app): no impersonation needed_

## The fix: Fix the cause, not the symptom

- Add them to the Requesters group
- Don't add a role directly to the user
- Don't loosen the ACL to make it work
- Retest as that user, then turn debug off
