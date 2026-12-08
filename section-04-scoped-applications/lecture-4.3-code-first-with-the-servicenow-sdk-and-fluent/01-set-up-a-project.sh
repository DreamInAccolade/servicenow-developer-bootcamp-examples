# Set up a project
# Where: Terminal  (VS Code)
# [KEY IDEA] code lines 1-1: init creates a project, or converts an existing app (--from)
# [BEST PRACTICE] code lines 2-2: Your password goes in the SDK's credential store, never in code
# [TIP] code lines 3-4: Build, then deploy, over and over

npx @servicenow/sdk init        # create or connect an app project
npx now-sdk auth --add <your-instance>   # store your login
npm run build                   # check and compile the app
npm run deploy                  # install it on your instance
