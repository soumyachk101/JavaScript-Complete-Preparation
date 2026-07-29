/* =============================================================
   08-Strings / 06-regex-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does calling test() repeatedly on a /g regex give alternating results?

// ---- BEKKHA (Bangla) ----
// /g flag thakle regex object ekta lastIndex mone rakhe - por-er bar
// oikhan theke khoja shuru kore. Tai same text-e barbar test() dile
// true, true, false, true erokom ashe.
// Ei jonno reusable validation-e KOKHONO /g flag rakhbe na.
// Fix: hoy /g bad dao, na hoy prottek bar pattern.lastIndex = 0 koro.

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
// placeholder

// ---- UTTOR (short answer) ----
// /g regex lastIndex mone rakhe, tai test() stateful; validation-e /g dio na.
