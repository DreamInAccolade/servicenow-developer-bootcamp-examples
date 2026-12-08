// Lecture 3.3: Functions, objects, arrays and JSON
// Example: stringify and parse
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Key Idea] lines 1-2: stringify: object to text
// [Key Idea] lines 4-5: parse: text back to an object
// [Why] lines 1-1: This is how data travels in REST APIs

const payload = JSON.stringify({ count: urgent.length, numbers: numbers });
gs.info(payload);   // {"count":2,"numbers":["INC0010001","INC0010005"]}

const data = JSON.parse(payload);
gs.info(data.count + ' critical incidents');
