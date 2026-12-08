# Lecture 12.4: Performance

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-script-open-requests-per-agent.js](background-script-open-requests-per-agent.js) | Count with the database | Background script: open requests per agent |

### Count with the database

- **Mistake:** Every record travels to the script: slow on big tables
- **Best Practice:** GlideAggregate: the database groups and counts
- **Key Idea:** One row per agent, not one per request
