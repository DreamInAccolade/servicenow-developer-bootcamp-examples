// Lecture 3.5: Modern JavaScript in scoped apps
// Example: Modern vs classic
// Where: Scoped (ES12) vs global (ES5)
// Scope: global
// [Es12] lines 2-2: Destructuring pulls fields out in one line
// [Es12] lines 3-4: Spread and template literals
// [Es5] lines 6-10: The same result, the classic way

// Scoped app, ES12 mode
const { number, short_description: desc } = summary;
const tags = [...oldTags, 'vip'];
gs.info(`${number}: ${desc}`);

// Global, ES5 style
var number2 = summary.number;
var desc2 = summary.short_description;
var tags2 = oldTags.concat(['vip']);
gs.info(number2 + ': ' + desc2);
