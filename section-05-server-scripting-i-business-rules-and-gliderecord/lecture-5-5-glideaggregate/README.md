# Lecture 5.5: GlideAggregate

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-count-open-requests.js](background-count-open-requests.js) | Count open requests | Scripts - Background > scope: Help Desk Plus |
| [background-open-requests-per-group.js](background-open-requests-per-group.js) | Open requests per group | Scripts - Background > scope: Help Desk Plus |

### Count open requests

- **Key Idea:** Filters work just like GlideRecord
- **Key Idea:** Ask for COUNT, the database does the work
- **Tip:** getAggregate() returns the number as a string

### Open requests per group

- **Key Idea:** One result row per assignment group
- **Tip:** Sort groups by their count
- **Key Idea:** Read the group's name and its count
