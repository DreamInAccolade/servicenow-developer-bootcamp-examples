# Lecture 11.6: Lab: agent page and portal widget (solution)

## [The form](widget-my-open-requests/template.html)

- Where: Widget: My open requests > HTML template

## [Handle the input](widget-my-open-requests/server.js)

- Where: Widget: My open requests > Server script
- **Key Idea:** input only exists when the client sends something
- **Best Practice:** Secure insert: ACLs and business rules still apply
- **Tip:** Same script also refreshes the list

## [Submit and give feedback](widget-my-open-requests/client.js)

- Where: Widget: My open requests > Client controller
- **Key Idea:** Date to yyyy-MM-dd, then c.server.get: a promise
- **Best Practice:** Show the number, refresh the list, clear the form
- **Mistake:** Always tell the user when it fails

## [Option schema (unchanged)](widget-my-open-requests/option-schema.json)

- Where: Widget: My open requests > Option schema

## Solution: agent page: Three events, zero scripts

- **Open**: listQuery = active=true
- **VIP**: listQuery = active=true^vip=true
- **Due today**: needed_by is today, active
- **How**: Visualization clicked: update state
