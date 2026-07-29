/* =============================================================
   02-DataTypes / 02-numbers / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you compare two decimal numbers safely?

// ---- EXPLANATION ----
// Never use === on computed decimals. Compare the DIFFERENCE against a tiny
// tolerance instead: Math.abs(a - b) < Number.EPSILON.
// Number.EPSILON is the smallest gap the format can represent near 1, so it
// works as a "close enough" threshold for everyday maths.

// ---- CODE ----
const computedValue = 0.1 + 0.2;
const expectedValue = 0.3;

console.log("strict equality:", computedValue === expectedValue);
console.log("Number.EPSILON:", Number.EPSILON);
console.log("difference:", Math.abs(computedValue - expectedValue));
console.log("close enough?", Math.abs(computedValue - expectedValue) < Number.EPSILON);

function areAlmostEqual(firstNumber, secondNumber) {
  return Math.abs(firstNumber - secondNumber) < Number.EPSILON;
}
console.log("helper says:", areAlmostEqual(0.1 + 0.2, 0.3));

// ---- OUTPUT ----
// strict equality: false
// Number.EPSILON: 2.220446049250313e-16
// difference: 5.551115123125783e-17
// close enough? true
// helper says: true

// ---- ANSWER ----
// Compare the absolute difference against Number.EPSILON instead of using ===.
