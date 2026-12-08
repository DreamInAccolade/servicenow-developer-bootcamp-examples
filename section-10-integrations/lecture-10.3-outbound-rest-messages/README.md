# Lecture 10.3: Outbound REST Messages

Code examples shown in this lecture.

## [Call it from a business rule](01-call-it-from-a-business-rule.js)

- Where to run: Business rule: Holiday check  >  Request  >  async, after insert/update  (names simplified)
- **Key Idea:** Message and method by name, fill the variables
- **Best Practice:** Check the status before you trust the body
- **Key Idea:** Parse JSON, then act on the result

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
