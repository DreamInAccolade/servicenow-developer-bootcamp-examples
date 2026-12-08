# Lecture 2.2: Tables, fields and the dictionary

Code examples shown in this lecture.

## [The dictionary is just a table](01-the-dictionary-is-just-a-table.js)

- Where to run: Scripts - Background
- **Key Idea:** One dictionary entry per field, on the table that defines it
- **Guard:** Skip the entry that describes the table itself
- **Mistake:** Inherited fields live on the parent, like task

## [Values versus labels](02-values-versus-labels.js)

- Where to run: Scripts - Background
- **Best Practice:** Query choices by their stored value
- **Key Idea:** getValue gives the stored value
- **Key Idea:** getDisplayValue gives the label users see

## [Smart dictionary settings](03-smart-dictionary-settings.txt)

- Where to run: Dictionary entry  >  Default value  /  Attributes
- **Tip:** Defaults can be a short script
- **Tip:** Show email and title while users type
- **Best Practice:** Make those extra columns searchable

> Names like `x_hdp_...` are simplified. Replace them with your own app's scope.
