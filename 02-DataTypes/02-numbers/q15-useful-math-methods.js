/* =============================================================
   02-DataTypes / 02-numbers / Q15
   ============================================================= */

// ---- QUESTION ----
// Which Math methods come up most often in everyday code?

// ---- EXPLANATION ----
// Math.max / Math.min take separate arguments, not an array - spread the array
// with ... to use them. Math.abs strips the sign, Math.sign reports it,
// Math.pow is the old form of **, and Math.sqrt / Math.cbrt handle roots.
// Math.max() with no arguments returns -Infinity, which surprises people who
// pass an empty array.

// ---- CODE ----
const scoreList = [45, 92, 78, 12];

console.log("max:", Math.max(...scoreList));
console.log("min:", Math.min(...scoreList));
console.log("abs(-7):", Math.abs(-7));
console.log("sign(-7):", Math.sign(-7), "| sign(0):", Math.sign(0));
console.log("2 ** 10 :", Math.pow(2, 10), "same as", 2 ** 10);
console.log("sqrt(144):", Math.sqrt(144));
console.log("empty spread:", Math.max(...[]));

// ---- OUTPUT ----
// max: 92
// min: 12
// abs(-7): 7
// sign(-7): -1 | sign(0): 0
// 2 ** 10 : 1024 same as 1024
// sqrt(144): 12
// empty spread: -Infinity

// ---- ANSWER ----
// max/min (spread arrays into them), abs, sign, pow/**, sqrt - and remember
// Math.max() on an empty list gives -Infinity.
