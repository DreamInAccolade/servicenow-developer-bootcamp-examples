# Lecture 11.5: Build a widget

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [widget-my-open-requests/template.html](widget-my-open-requests/template.html) | Show it | Widget: My open requests > HTML template |
| [widget-my-open-requests/server.js](widget-my-open-requests/server.js) | Fetch the data | Widget: My open requests > Server script |
| [widget-my-open-requests/client.js](widget-my-open-requests/client.js) | Make it live | Widget: My open requests > Client controller |
| [widget-my-open-requests/option-schema.json](widget-my-open-requests/option-schema.json) | Option schema: paste into the widget's Option schema field | Widget: My open requests > Option schema |

### Show it

- **Key Idea:** ng-repeat: one row per request, linked to its page
- **Key Idea:** Double curly braces print values
- **Best Practice:** Always design the empty state

### Fetch the data

- **Key Idea:** Only my active requests, secure, newest first
- **Best Practice:** The limit comes from the widget's options
- **Mistake:** Fill data with plain values: strings, not GlideRecords

### Make it live

- **Key Idea:** c is the controller: the template sees c.data as data
- **Key Idea:** recordWatch: listen to changes on the table
- **Tip:** Re-run the server script, refresh the list
