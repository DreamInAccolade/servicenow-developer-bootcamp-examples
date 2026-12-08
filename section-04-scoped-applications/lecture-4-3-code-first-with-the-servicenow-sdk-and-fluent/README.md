# Lecture 4.3: Code-first with the ServiceNow SDK and Fluent

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [terminal-set-up-a-project.sh](terminal-set-up-a-project.sh) | Set up a project | Terminal (VS Code) |
| [fluent-a-table-written-as-code.ts](fluent-a-table-written-as-code.ts) | A table, written as code | src/fluent/device-loan.now.ts |

### Set up a project

- **Key Idea:** init creates a project, or converts an existing app (--from)
- **Best Practice:** Your password goes in the SDK's credential store, never in code
- **Tip:** Build, then deploy, over and over

### A table, written as code

- **Key Idea:** Import only the building blocks you need
- **Mistake:** The table name must start with your scope
- **Key Idea:** Each field is a typed column
