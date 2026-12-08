# Lecture 3.3: Functions, objects, arrays and JSON

Code shown in this lecture. Each file's header says where it goes in ServiceNow.

| File | What it is | Where it goes |
|---|---|---|
| [background-write-it-once-use-it-everywhere.js](background-write-it-once-use-it-everywhere.js) | Write it once, use it everywhere | Scripts - Background | scope: Help Desk Plus |
| [background-one-record-one-object.js](background-one-record-one-object.js) | One record, one object | Scripts - Background | scope: Help Desk Plus |
| [background-collect-filter-and-map.js](background-collect-filter-and-map.js) | Collect, filter and map | Scripts - Background | scope: Help Desk Plus |
| [background-stringify-and-parse.js](background-stringify-and-parse.js) | stringify and parse | Scripts - Background | scope: Help Desk Plus |

### Write it once, use it everywhere

- **Key Idea:** A function takes input and returns a result
- **Tip:** An object as a lookup beats a long switch
- **Key Idea:** Arrow functions: short and modern

### One record, one object

- **Key Idea:** An object literal: keys and values
- **Best Practice:** Copy values out with getValue
- **Tip:** Display values for people, raw values for logic

### Collect, filter and map

- **Key Idea:** push adds each summary to the array
- **Key Idea:** filter keeps only what matches
- **Key Idea:** map turns each item into something new

### stringify and parse

- **Key Idea:** stringify: object to text
- **Key Idea:** parse: text back to an object
- **Why:** This is how data travels in REST APIs
