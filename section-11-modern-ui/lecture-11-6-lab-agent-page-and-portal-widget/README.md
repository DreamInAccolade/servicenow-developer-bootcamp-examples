# Lecture 11.6: Lab: agent page and portal widget

_Both user interfaces for Help Desk Plus_

## Your mission: Two parts

- **Agent page**: Click a counter: filter the list
- **Three filters**: Open, VIP, due today
- **Portal widget**: Add a raise-a-request form
- **Feedback**: Message with the new number

## Hints: Before you start

- Reuse the listQuery state from lecture 3
- Counter clicked: update client state, no script
- Widget: c.server.get sends input to the server
- Needed by is mandatory: remember section 6

## How to use this folder

1. Try it yourself first: `starter/` has a stub for each script, with TODOs.
2. Then compare with `solution/` (full code and the steps from the solution video).

## Files

| Starter | Solution | Where it goes |
|---|---|---|
| [starter/widget-my-open-requests/template.html](starter/widget-my-open-requests/template.html) | [solution/widget-my-open-requests/template.html](solution/widget-my-open-requests/template.html) | Widget: My open requests > HTML template |
| [starter/widget-my-open-requests/server.js](starter/widget-my-open-requests/server.js) | [solution/widget-my-open-requests/server.js](solution/widget-my-open-requests/server.js) | Widget: My open requests > Server script |
| [starter/widget-my-open-requests/client.js](starter/widget-my-open-requests/client.js) | [solution/widget-my-open-requests/client.js](solution/widget-my-open-requests/client.js) | Widget: My open requests > Client controller |
| [starter/widget-my-open-requests/option-schema.json](starter/widget-my-open-requests/option-schema.json) | [solution/widget-my-open-requests/option-schema.json](solution/widget-my-open-requests/option-schema.json) | Widget: My open requests > Option schema |
