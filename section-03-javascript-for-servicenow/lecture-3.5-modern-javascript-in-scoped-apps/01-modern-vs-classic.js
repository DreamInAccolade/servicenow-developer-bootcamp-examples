// Modern vs classic
// Where: Scoped (ES12)  vs  global (ES5)
// [ES12] code lines 2-2: Destructuring pulls fields out in one line
// [ES12] code lines 3-4: Spread and template literals
// [ES5] code lines 6-10: The same result, the classic way

// Scoped app, ES12 mode
const { number, short_description: desc } = summary;
const tags = [...oldTags, 'vip'];
gs.info(`${number}: ${desc}`);

// Global, ES5 style
var number2 = summary.number;
var desc2 = summary.short_description;
var tags2 = oldTags.concat(['vip']);
gs.info(number2 + ': ' + desc2);
