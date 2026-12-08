# Lecture 4.3: Code-first with the ServiceNow SDK and Fluent
# Example: Set up a project
# Where: Terminal (VS Code)
# [Key Idea] lines 1-1: init creates a project, or converts an existing app (--from)
# [Best Practice] lines 2-2: Your password goes in the SDK's credential store, never in code
# [Tip] lines 3-4: Build, then deploy, over and over

npx @servicenow/sdk init        # create or connect an app project
npx now-sdk auth --add <your-instance>   # store your login
npm run build                   # check and compile the app
npm run deploy                  # install it on your instance
