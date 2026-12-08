# Lecture 10.4: Scripted REST APIs

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [scripted-rest-get-requests-number.js](scripted-rest-get-requests-number.js) | Read one request | Scripted REST resource: GET /requests/{number} |
| [scripted-rest-post-requests.js](scripted-rest-post-requests.js) | Create a request | Scripted REST resource: POST /requests |

### Read one request

- **Best Practice:** GlideRecordSecure: the caller's ACLs apply
- **Key Idea:** A proper 404, not an empty 200
- **Key Idea:** Your JSON, your field names

### Create a request

- **Best Practice:** Validate input, answer 400 when it's wrong
- **Key Idea:** Map your API names to fields, insert, check it worked
- **Key Idea:** 201 Created, with the new number
