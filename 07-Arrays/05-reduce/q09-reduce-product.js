/* =============================================================
   07-Arrays / 05-reduce / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you multiply all the numbers in an array together with reduce()?

// ---- EXPLANATION ----
// For a product, the initial value must be 1, not 0.
// Using 0 multiplies everything by 0, making the final answer 0 - a classic trap.
// 1 is the identity for multiplication, so it doesn't affect anything.
// Sum uses 0, product uses 1 - remembering these two is enough.

// ---- CODE ----
const factorList = [2, 3, 4];

const correctProduct = factorList.reduce(function (runningProduct, currentFactor) {
  return runningProduct * currentFactor;
}, 1);

const buggyProduct = factorList.reduce(function (runningProduct, currentFactor) {
  return runningProduct * currentFactor;
}, 0);

console.log("with initial 1 ->", correctProduct);
console.log("with initial 0 ->", buggyProduct);

// ---- OUTPUT ----
// with initial 1 -> 24
// with initial 0 -> 0

// ---- ANSWER ----
// For a product, the initial value must be 1 - using 0 will always give a result of 0.
