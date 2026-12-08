# Lecture 8.3: ACL scripting

Code examples shown in this lecture.

## [Requesters edit their own, while Open](01-requesters-edit-their-own-while-open.js)

- Where to run: ACL: x_hdp_request  >  write  >  Requires role: x_hdp.user  (names simplified)
- **Key Idea:** Only the person who opened it
- **Key Idea:** And only while it's still Open
- **Best Practice:** A small function keeps the logic readable

## [VIP requests: VIP group only](02-vip-requests-vip-group-only.js)

- Where to run: ACL: x_hdp_request  >  write  >  x_hdp.agent, from 8.2  (names simplified)
- **Key Idea:** Normal requests: nothing more to check
- **Key Idea:** Group from a property: a condition can't do this
- **Tip:** isMemberOf works without a query of your own

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
