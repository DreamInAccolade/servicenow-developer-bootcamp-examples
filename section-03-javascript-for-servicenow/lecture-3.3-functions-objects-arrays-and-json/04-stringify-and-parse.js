// stringify and parse
// Where: Scripts - Background  ·  scope: Help Desk Plus
// [KEY IDEA] code lines 1-2: stringify: object to text
// [KEY IDEA] code lines 4-5: parse: text back to an object
// [WHY] code lines 1-1: This is how data travels in REST APIs

const payload = JSON.stringify({ count: urgent.length, numbers: numbers });
gs.info(payload);   // {"count":2,"numbers":["INC0010001","INC0010005"]}

const data = JSON.parse(payload);
gs.info(data.count + ' critical incidents');
