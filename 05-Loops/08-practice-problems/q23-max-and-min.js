/* =============================================================
   05-Loops / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Find the maximum and minimum of an array with a single loop.

// ---- EXPLANATION ----
// Start with max = -Infinity and min = +Infinity — that way the first
// element replaces both immediately. Trap: starting at 0 gives a wrong max
// for an all-negative array. Math.max(...list) is convenient, but on very
// large arrays (~100k+), spread can cause a stack overflow — then a loop
// is the reliable choice.

// ---- CODE ----
const numberList = [-5, -12, -3, -40];

let maximumNumber = -Infinity;
let minimumNumber = Infinity;
for (const currentNumber of numberList) {
  if (currentNumber > maximumNumber) maximumNumber = currentNumber;
  if (currentNumber < minimumNumber) minimumNumber = currentNumber;
}

console.log("Max:", maximumNumber);
console.log("Min:", minimumNumber);
console.log("using Math.max:", Math.max(...numberList));

// Starting at 0
let wrongMax = 0;
for (const currentNumber of numberList) {
  if (currentNumber > wrongMax) wrongMax = currentNumber;
}
console.log("wrong max when starting at 0:", wrongMax);

// ---- OUTPUT ----
// Max: -3
// Min: -40
// using Math.max: -3
// wrong max when starting at 0: 0

// ---- ANSWER ----
// Start max at -Infinity, min at Infinity; starting at 0 breaks for negative arrays.
