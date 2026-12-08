# Lecture 3.2: Variables, conditions and loops

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-let-const-and-var.js](background-let-const-and-var.js) | let, const and var | Scripts - Background | scope: Help Desk Plus |
| [background-strings-not-numbers.js](background-strings-not-numbers.js) | Strings, not numbers | Scripts - Background | scope: Help Desk Plus |
| [background-if-and-switch.js](background-if-and-switch.js) | if and switch | Scripts - Background | scope: Help Desk Plus |
| [background-for-and-the-gliderecord-while.js](background-for-and-the-gliderecord-while.js) | for, and the GlideRecord while | Scripts - Background | scope: Help Desk Plus |

### let, const and var

- **Best Practice:** Default to const
- **Key Idea:** Use let when the value changes
- **Tip:** var: older scripts and global code

### Strings, not numbers

- **Key Idea:** getValue returns a string, or null if empty
- **Mistake:** Strict compare with a number fails
- **Best Practice:** Compare to a string, or convert first

### if and switch

- **Tip:** switch is clean when you test one value
- **Mistake:** Forget break, and it falls through
- **Key Idea:** if for everything else

### for, and the GlideRecord while

- **Key Idea:** A classic for loop over an array
- **Key Idea:** next() moves to the next record
- **Best Practice:** Limit results while you experiment
