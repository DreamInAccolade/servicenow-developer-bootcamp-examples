# Lecture 10.4: Scripted REST APIs

Code examples shown in this lecture.

## [Read one request](01-read-one-request.js)

- Where to run: Scripted REST resource: GET /requests/{number}  (names simplified)
- **Best Practice:** GlideRecordSecure: the caller's ACLs apply
- **Key Idea:** A proper 404, not an empty 200
- **Key Idea:** Your JSON, your field names

## [Create a request](02-create-a-request.js)

- Where to run: Scripted REST resource: POST /requests  (names simplified)
- **Best Practice:** Validate input, answer 400 when it's wrong
- **Key Idea:** Map your API names to fields, insert, check it worked
- **Key Idea:** 201 Created, with the new number

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
