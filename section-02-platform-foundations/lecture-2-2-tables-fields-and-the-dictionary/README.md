# Lecture 2.2: Tables, fields and the dictionary

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-the-dictionary-is-just-a-table.js](background-the-dictionary-is-just-a-table.js) | The dictionary is just a table | Scripts - Background |
| [background-values-versus-labels.js](background-values-versus-labels.js) | Values versus labels | Scripts - Background |
| [smart-dictionary-settings.txt](smart-dictionary-settings.txt) | Smart dictionary settings | Dictionary entry > Default value / Attributes |

### The dictionary is just a table

- **Key Idea:** One dictionary entry per field, on the table that defines it
- **Guard:** Skip the entry that describes the table itself
- **Mistake:** Inherited fields live on the parent, like task

### Values versus labels

- **Best Practice:** Query choices by their stored value
- **Key Idea:** getValue gives the stored value
- **Key Idea:** getDisplayValue gives the label users see

### Smart dictionary settings

- **Tip:** Defaults can be a short script
- **Tip:** Show email and title while users type
- **Best Practice:** Make those extra columns searchable
