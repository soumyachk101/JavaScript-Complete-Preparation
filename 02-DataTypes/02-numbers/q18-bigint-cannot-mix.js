/* =============================================================
   02-DataTypes / 02-numbers / Q18
   ============================================================= */

// ---- QUESTION ----
// What happens if you add a BigInt and a regular Number together?

// ---- EXPLANATION ----
// TypeError. JavaScript refuses to guess whether the result should be exact or
// approximate, so you must convert one side yourself: BigInt(regularNumber) or
// Number(bigIntValue).
// Converting a BigInt down to Number can lose precision, which is exactly the
// risk the error is protecting you from.

// ---- CODE ----
const bigValue = 10n;
const regularValue = 5;

try {
  console.log(bigValue + regularValue);
} catch (error) {
  console.log("mixing directly:", error.constructor.name);
  console.log("message:", error.message);
}

console.log("convert up  :", bigValue + BigInt(regularValue));
console.log("convert down:", Number(bigValue) + regularValue);

console.log("comparison still works:", bigValue > regularValue);

// ---- OUTPUT ----
// mixing directly: TypeError
// message: Cannot mix BigInt and other types, use explicit conversions
// convert up  : 15n
// convert down: 15
// comparison still works: true

// ---- ANSWER ----
// A TypeError - convert one side with BigInt() or Number() first, though
// converting down can lose precision.
