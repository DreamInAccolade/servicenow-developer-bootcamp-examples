# Lecture 2.6: Lab: build the data model

Code examples shown in this lecture.

## [Equipment Request](01-equipment-request.txt)

- Where to run: x_hdp_request  (names simplified: use your scope prefix)
- **Step:** Extend Task, and set a number prefix
- **Tip:** Choice values in lowercase, labels for people
- **Key Idea:** Read-only: a business rule will set it later
- **Tip:** Create the Asset table first, or come back to this

## [Asset](02-asset.txt)

- Where to run: x_hdp_asset  (stand-alone table)
- **Step:** No parent table this time
- **Key Idea:** Unique: no two assets share a serial
- **Tip:** Add a qualifier: active users only

## [Roles and a group](03-roles-and-a-group.txt)

- Where to run: Roles  (names simplified)
- **Key Idea:** Each role contains the one below it
- **Best Practice:** Roles go on the group, not on people
- **Mistake:** The group is data: it won't be in your update set

## [Verify it with a script](04-verify-it-with-a-script.js)

- Where to run: Scripts - Background  (use your real table names)
- **Key Idea:** Tables are records too, in sys_db_object
- **Tip:** Dot-walk to the parent table's name
- **Check:** Expect: request extends task, asset extends nothing

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
