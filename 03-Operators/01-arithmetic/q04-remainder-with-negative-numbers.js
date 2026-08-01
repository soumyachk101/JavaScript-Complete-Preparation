/* =============================================================
   03-Operators / 01-arithmetic / Q04
   ============================================================= */

// ---- QUESTION ----
// What does % return for negative numbers, and how do you get a always-positive
// mathematical modulo?

// ---- EXPLANATION ----
// JavaScript's % copies the sign of the LEFT operand, so -7 % 3 is -1 while
// 7 % -3 is 1. Many languages (Python, Ruby) instead copy the right operand's
// sign, which is why ported code breaks here.
// When you need a value guaranteed to land in 0..divisor-1 - array indexes,
// clock faces, circular buffers - use ((value % divisor) + divisor) % divisor.

// ---- CODE ----
function positiveModulo(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

const testPairs = [[7, 3], [-7, 3], [7, -3], [-7, -3]];

for (const [value, divisor] of testPairs) {
  console.log(
    (value + " % " + divisor).padEnd(10),
    "-> raw:", String(value % divisor).padStart(2),
    "| positiveModulo:", positiveModulo(value, divisor)
  );
}

// Practical use: stepping backwards through an array without going negative.
const weekdayNames = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const currentIndex = 0;
console.log("previous day (raw %):", weekdayNames[(currentIndex - 1) % 5]);
console.log("previous day (safe) :", weekdayNames[positiveModulo(currentIndex - 1, 5)]);

// ---- OUTPUT ----
// 7 % 3      -> raw:  1 | positiveModulo: 1
// -7 % 3     -> raw: -1 | positiveModulo: 2
// 7 % -3     -> raw:  1 | positiveModulo: -2
// -7 % -3    -> raw: -1 | positiveModulo: -1
// previous day (raw %): undefined
// previous day (safe) : Fri

// ---- ANSWER ----
// % takes the sign of the left operand; wrap it as ((v % d) + d) % d whenever you
// need a non-negative result.
