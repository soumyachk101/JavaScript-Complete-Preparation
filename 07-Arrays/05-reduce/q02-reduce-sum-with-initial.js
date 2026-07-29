/* =============================================================
   07-Arrays / 05-reduce / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you sum an array of numbers using reduce() with an initial value?

// ---- EXPLANATION ----
// The second argument is the initial value - for summing, the convention is to pass 0.
// With an initial value, the accumulator starts there and the loop runs from index 0.
// This is safe, because even on an empty array you'll get 0, not an error.
// Build the habit: whenever you write reduce(), always give an initial value.

// ---- CODE ----
const billAmounts = [199, 349, 89, 1200];

const grandTotal = billAmounts.reduce(function (runningTotal, currentAmount) {
  return runningTotal + currentAmount;
}, 0);

console.log("billAmounts ->", billAmounts);
console.log("grandTotal ->", grandTotal);

// ---- OUTPUT ----
// billAmounts -> [ 199, 349, 89, 1200 ]
// grandTotal -> 1837

// ---- ANSWER ----
// reduce(callback, 0) is used for summing; giving 0 as the initial value keeps it safe.
