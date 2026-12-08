# Lecture 5.4: Encoded queries and dot-walking

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-rebuild-a-list-filter-in-code.js](background-rebuild-a-list-filter-in-code.js) | Rebuild a list filter in code | Scripts - Background > scope: Help Desk Plus |
| [background-addorcondition.js](background-addorcondition.js) | addOrCondition() | Scripts - Background > scope: Help Desk Plus |
| [background-reach-through-references.js](background-reach-through-references.js) | Reach through references | Scripts - Background > scope: Help Desk Plus |

### Rebuild a list filter in code

- **Key Idea:** ^ means AND, copied straight from the list
- **Tip:** One line replaces three separate conditions
- **Best Practice:** For big tables, count with GlideAggregate

### addOrCondition()

- **Key Idea:** VIP OR laptop
- **Key Idea:** Then AND active, for the whole query
- **Tip:** ^OR is how OR looks in an encoded query

### Reach through references

- **Key Idea:** Dot-walk inside the query itself
- **Key Idea:** Dot-walk to read fields on referenced records
- **Tip:** No extra GlideRecord, the platform follows it
