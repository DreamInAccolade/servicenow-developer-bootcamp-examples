# Lecture 4.3: Code-first with the ServiceNow SDK and Fluent

Code examples shown in this lecture.

## [Set up a project](01-set-up-a-project.sh)

- Where to run: Terminal  (VS Code)
- **Key Idea:** init creates a project, or converts an existing app (--from)
- **Best Practice:** Your password goes in the SDK's credential store, never in code
- **Tip:** Build, then deploy, over and over

## [A table, written as code](02-a-table-written-as-code.ts)

- Where to run: src/fluent/device-loan.now.ts  (names simplified)
- **Key Idea:** Import only the building blocks you need
- **Mistake:** The table name must start with your scope
- **Key Idea:** Each field is a typed column

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
