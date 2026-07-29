/* =============================================================
   02-DataTypes / 02-numbers / Q01
   ============================================================= */

// ---- QUESTION ----
// Does JavaScript have separate types for integers and decimals?

// ---- EXPLANATION ----
// No. There is a single `number` type, stored as a 64-bit floating point
// value, so 5 and 5.5 have exactly the same type.
// This is why 10 / 3 gives a decimal instead of truncating, and why integer
// division needs Math.floor or Math.trunc.

// ---- CODE ----
const wholeNumber = 5;
const decimalNumber = 5.5;

console.log("typeof whole  :", typeof wholeNumber);
console.log("typeof decimal:", typeof decimalNumber);
console.log("10 / 3 =", 10 / 3);
console.log("integer division:", Math.floor(10 / 3));
console.log("is 5 an integer?", Number.isInteger(wholeNumber));
console.log("is 5.5 an integer?", Number.isInteger(decimalNumber));

// ---- OUTPUT ----
// typeof whole  : number
// typeof decimal: number
// 10 / 3 = 3.3333333333333335
// integer division: 3
// is 5 an integer? true
// is 5.5 an integer? false

// ---- ANSWER ----
// One `number` type for everything; use Number.isInteger() to ask about whole
// numbers.
