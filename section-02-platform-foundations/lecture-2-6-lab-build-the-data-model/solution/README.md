# Lecture 2.6: Lab: build the data model (solution)

## [Equipment Request](equipment-request.txt)

- Where: x_hdp_request
- **Step:** Extend Task, and set a number prefix
- **Tip:** Choice values in lowercase, labels for people
- **Key Idea:** Read-only: a business rule will set it later
- **Tip:** Create the Asset table first, or come back to this

## [Asset](asset.txt)

- Where: x_hdp_asset (stand-alone table)
- **Step:** No parent table this time
- **Key Idea:** Unique: no two assets share a serial
- **Tip:** Add a qualifier: active users only

## [Roles and a group](roles-and-a-group.txt)

- Where: Roles
- **Key Idea:** Each role contains the one below it
- **Best Practice:** Roles go on the group, not on people
- **Mistake:** The group is data: it won't be in your update set

## [Verify it with a script](background-verify-it-with-a-script.js)

- Where: Scripts - Background (use your real table names)
- **Key Idea:** Tables are records too, in sys_db_object
- **Tip:** Dot-walk to the parent table's name
- **Check:** Expect: request extends task, asset extends nothing

## Stuck?: Compare with the solution

- **Try**: Build it yourself first
- **Compare**: Check each table against the specs
- **Solution**: Load the solution update set
- _Load the solution on a fresh instance, or after backing up your own work_
