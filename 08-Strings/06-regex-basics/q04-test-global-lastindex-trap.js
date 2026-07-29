/* =============================================================
   08-Strings / 06-regex-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does calling test() repeatedly on a /g regex give alternating results?

// ---- EXPLANATION ----
// With the /g flag, the regex object remembers a lastIndex — the next
// search starts from there. So calling test() repeatedly on the same text
// gives true, true, false, true, and so on.
// Because of this, NEVER keep the /g flag on a regex used for reusable validation.
// Fix: either drop /g, or reset pattern.lastIndex = 0 every time.

// ---- CODE ----
const globalCatPattern = /cat/g;
const catText = "cat cat";

console.log("call 1 ->", globalCatPattern.test(catText), "| lastIndex =", globalCatPattern.lastIndex);
console.log("call 2 ->", globalCatPattern.test(catText), "| lastIndex =", globalCatPattern.lastIndex);
console.log("call 3 ->", globalCatPattern.test(catText), "| lastIndex =", globalCatPattern.lastIndex);
console.log("call 4 ->", globalCatPattern.test(catText), "| lastIndex =", globalCatPattern.lastIndex);

const safeCatPattern = /cat/;
console.log("no-g call 1 ->", safeCatPattern.test(catText));
console.log("no-g call 2 ->", safeCatPattern.test(catText));

globalCatPattern.lastIndex = 0;
console.log("after manual reset ->", globalCatPattern.test(catText));

// ---- OUTPUT ----
// call 1 -> true | lastIndex = 3
// call 2 -> true | lastIndex = 7
// call 3 -> false | lastIndex = 0
// call 4 -> true | lastIndex = 3
// no-g call 1 -> true
// no-g call 2 -> true
// after manual reset -> true

// ---- ANSWER ----
// A /g regex remembers lastIndex, making test() stateful; don't use /g for validation.
