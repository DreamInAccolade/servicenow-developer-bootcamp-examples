// Lecture 3.2: Variables, conditions and loops
// Example: let, const and var
// Where: Scripts - Background | scope: Help Desk Plus
// Scope: Help Desk Plus (x_hdp)
// [Best Practice] lines 1-1: Default to const
// [Key Idea] lines 2-2: Use let when the value changes
// [Tip] lines 3-3: var: older scripts and global code

const MAX_RESULTS = 10;    // never reassigned
let count = 0;             // will change
var legacy = 'old style';  // you'll still see it everywhere

count = count + 1;
// MAX_RESULTS = 20;       // TypeError: can't reassign
