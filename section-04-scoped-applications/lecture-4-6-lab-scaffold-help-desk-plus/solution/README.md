# Lecture 4.6: Lab: scaffold Help Desk Plus (solution)

## [A quick self-check script](background-a-quick-self-check-script.js)

- Where: Scripts - Background > scope: Help Desk Plus
- **Key Idea:** Both tables should print OK
- **Key Idea:** The property should print 5, not MISSING
- **Tip:** Use your real table names from the app

## Solution: My build, step by step

- **Tables**: Asset first, then Request on task
- **Roles**: agent contains user, manager contains agent
- **Menu + property**: Four modules, then max_open = 5
- _In Studio, set each new file's application to Help Desk Plus_

## Common mistakes: If something's off

- Table built in global? Check its application field
- Module missing? Impersonate, then check roles
- Property MISSING? Check the name and prefix
- No number, or TASK numbers? Check task and prefix
