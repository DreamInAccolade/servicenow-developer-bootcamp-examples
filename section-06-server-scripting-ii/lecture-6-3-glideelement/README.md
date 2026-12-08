# Lecture 6.3: GlideElement

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [business-rule-a-field-change-audit-note.js](business-rule-a-field-change-audit-note.js) | A field change audit note | Business rule > Request > before update |
| [background-inside-a-reference-field.js](background-inside-a-reference-field.js) | Inside a reference field | Scripts - Background > scope: Help Desk Plus |

### A field change audit note

- **Key Idea:** The fields we care about
- **Key Idea:** changes(), display values and the field label
- **Best Practice:** One work note, only if something changed

### Inside a reference field

- **Key Idea:** Which table the reference points to
- **Key Idea:** Stored value is the sys_id, display is the display field
- **Tip:** nil() for empty references
