# Lecture 8.3: ACL scripting

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [acl-requesters-edit-their-own-while-open.js](acl-requesters-edit-their-own-while-open.js) | Requesters edit their own, while Open | ACL: x_hdp_request > write > Requires role: x_hdp.user |
| [acl-vip-requests-vip-group-only.js](acl-vip-requests-vip-group-only.js) | VIP requests: VIP group only | ACL: x_hdp_request > write > x_hdp.agent, from 8.2 |

### Requesters edit their own, while Open

- **Key Idea:** Only the person who opened it
- **Key Idea:** And only while it's still Open
- **Best Practice:** A small function keeps the logic readable

### VIP requests: VIP group only

- **Key Idea:** Normal requests: nothing more to check
- **Key Idea:** Group from a property: a condition can't do this
- **Tip:** isMemberOf works without a query of your own
