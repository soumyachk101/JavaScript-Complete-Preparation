/* =============================================================
   07-Arrays / 05-reduce / Q01
   ============================================================= */

// ---- QUESTION ----
// What arguments does the reduce() callback receive on each step?

// ---- EXPLANATION ----
// reduce()'s callback receives (accumulator, currentValue, index, wholeArray).
// The accumulator is the "value accumulated so far" - it gets updated at every step.
// Whatever you return becomes the accumulator for the next step - this chaining is the core idea.
// The return value of the final step becomes reduce()'s final result.

// ---- CODE ----
const priceList = [10, 20, 30];

const finalTotal = priceList.reduce(function (runningTotal, currentPrice, currentIndex) {
  console.log("index", currentIndex, "| runningTotal ->", runningTotal, "| currentPrice ->", currentPrice);
  return runningTotal + currentPrice;
}, 0);

console.log("finalTotal ->", finalTotal);

// ---- OUTPUT ----
// index 0 | runningTotal -> 0 | currentPrice -> 10
// index 1 | runningTotal -> 10 | currentPrice -> 20
// index 2 | runningTotal -> 30 | currentPrice -> 30
// finalTotal -> 60

// ---- ANSWER ----
// Callback receives (accumulator, currentValue, index, array); the return value becomes the next accumulator.
