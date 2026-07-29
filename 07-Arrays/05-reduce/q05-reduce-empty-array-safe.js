/* =============================================================
   07-Arrays / 05-reduce / Q05
   ============================================================= */

// ---- QUESTION ----
// How does giving an initial value make reduce() safe on an empty array?

// ---- EXPLANATION ----
// With an initial value, the accumulator is already ready, no element is needed to start it.
// If the array is empty, the callback never runs, and the initial value itself is returned.
// So an empty cart gives total 0, an empty list gives {} - everything comes out naturally.
// This single habit prevents a lot of production crashes.

// ---- CODE ----
const emptyCart = [];
let callbackRunCount = 0;

const safeTotal = emptyCart.reduce(function (runningTotal, currentPrice) {
  callbackRunCount = callbackRunCount + 1;
  return runningTotal + currentPrice;
}, 0);

const safeGrouping = emptyCart.reduce(function (groupedResult, currentItem) {
  return groupedResult;
}, {});

console.log("safeTotal ->", safeTotal);
console.log("how many times the callback ran ->", callbackRunCount);
console.log("safeGrouping ->", safeGrouping);

// ---- OUTPUT ----
// safeTotal -> 0
// how many times the callback ran -> 0
// safeGrouping -> {}

// ---- ANSWER ----
// With an initial value, the callback doesn't run on an empty array, the initial value itself is returned.
