# Lecture 9.6: Lab: fulfilment flow with a custom action (solution)

## Solution: The happy path

- **Approve**: Ask for Approval: Opened by > Manager
- **Calculate**: Due date action, then Create Record
- **Update**: Due date, asset, Work in Progress
- _If Opened by has no manager: send it to the Help Desk Leads group_

## Solution: The other branches

- **Rejected**: Closed Incomplete, email the requester
- **Error handler**: Work note and an email to the leads
- **Done**: Approved: email with the due date
- _Every branch ends with a human knowing what happened_

## Optional: Compare with Build Agent

- If your instance has Build Agent
- Describe the flow in plain words
- Compare its draft with yours
- Keep what's better, fix what's wrong
