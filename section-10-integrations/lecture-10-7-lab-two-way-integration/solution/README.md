# Lecture 10.7: Lab: two-way integration (solution)

## [Accept the external ID](scripted-rest-post-requests.js)

- Where: Scripted REST resource: POST /requests (changed lines)
- **Key Idea:** correlation_id: the other system's ID
- **Tip:** correlation_display: which system it was
- **Best Practice:** The rest of the resource stays the same

## [Call the tool back on close](business-rule-notify-monitoring.js)

- Where: Business rule: Notify monitoring > Request > async, after update
- **Key Idea:** Only closed requests that came from the tool
- **Best Practice:** Timeout, JSON header, then a clean JSON body
- **Key Idea:** Check the status, log failures

## Solution: import, then test: Close the loop

- **Import**: Scheduled Data Import: daily, 02:00
- **Inbound**: Postman + OAuth: POST with external_id
- **Outbound**: Close it: the echo shows our JSON
- _Two-way means two failure points: log both_
