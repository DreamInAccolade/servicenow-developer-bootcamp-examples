# Lecture 10.7: Lab: two-way integration

Code examples shown in this lecture.

## [Accept the external ID](01-accept-the-external-id.js)

- Where to run: Scripted REST resource: POST /requests  (changed lines)  (names simplified)
- **Key Idea:** correlation_id: the other system's ID
- **Tip:** correlation_display: which system it was
- **Best Practice:** The rest of the resource stays the same

## [Call the tool back on close](02-call-the-tool-back-on-close.js)

- Where to run: Business rule: Notify monitoring  >  Request  >  async, after update  (names simplified)
- **Key Idea:** Only closed requests that came from the tool
- **Best Practice:** Timeout, JSON header, then a clean JSON body
- **Key Idea:** Check the status, log failures

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
