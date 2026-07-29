/* =============================================================
   02-DataTypes / 02-numbers / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does 0.1 + 0.2 not equal 0.3?

// ---- EXPLANATION ----
// Numbers are stored in binary. 0.1 and 0.2 cannot be represented exactly in
// binary, just as 1/3 cannot be written exactly in decimal, so tiny rounding
// errors survive into the result.
// This is not a JavaScript bug - every language using IEEE-754 doubles behaves
// the same way.

// ---- CODE ----
const firstValue = 0.1;
const secondValue = 0.2;
const sum = firstValue + secondValue;

console.log("0.1 + 0.2 =", sum);
console.log("=== 0.3 ?", sum === 0.3);
console.log("full precision:", sum.toFixed(20));
console.log("another example, 0.1 * 3 =", 0.1 * 3);

// ---- OUTPUT ----
// 0.1 + 0.2 = 0.30000000000000004
// === 0.3 ? false
// full precision: 0.30000000000000004441
// another example, 0.1 * 3 = 0.30000000000000004

// ---- ANSWER ----
// Binary floating point cannot store 0.1 and 0.2 exactly, so a tiny rounding
// error remains.
