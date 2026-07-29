/* =============================================================
   07-Arrays / 05-reduce / Q06
   ============================================================= */

// ---- QUESTION ----
// What goes wrong if you forget to return the accumulator from the reduce callback?

// ---- EXPLANATION ----
// If the callback doesn't return anything, it gives undefined, and that undefined becomes the accumulator for the next step.
// One step later, everything is ruined - for numbers you'll get NaN.
// It's even worse with an object accumulator - it might crash on the next step.
// Rule: the reduce() callback must return the accumulator on its last line.

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenTotal = numberList.reduce(function (runningTotal, currentNumber) {
  runningTotal + currentNumber;
}, 0);

const fixedTotal = numberList.reduce(function (runningTotal, currentNumber) {
  return runningTotal + currentNumber;
}, 0);

console.log("without return ->", brokenTotal);
console.log("with return ->", fixedTotal);

// ---- OUTPUT ----
// without return -> undefined
// with return -> 6

// ---- ANSWER ----
// Without a return, the accumulator becomes undefined, and the result comes out as NaN/undefined.
