/* =============================================================
   07-Arrays / 05-reduce / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you call reduce() without giving an initial value?

// ---- EXPLANATION ----
// Without an initial value, the FIRST element itself becomes the accumulator.
// The loop then starts from index 1, not index 0 - one step less.
// For a sum, the answer comes out the same, so the bug stays hidden.
// But the callback runs one time less - see the index logs below as proof.

// ---- CODE ----
const numberList = [5, 10, 15];

const withInitial = numberList.reduce(function (runningTotal, currentNumber, currentIndex) {
  console.log("with initial -> index", currentIndex);
  return runningTotal + currentNumber;
}, 0);

const withoutInitial = numberList.reduce(function (runningTotal, currentNumber, currentIndex) {
  console.log("without initial -> index", currentIndex);
  return runningTotal + currentNumber;
});

console.log("withInitial ->", withInitial, "| withoutInitial ->", withoutInitial);

// ---- OUTPUT ----
// with initial -> index 0
// with initial -> index 1
// with initial -> index 2
// without initial -> index 1
// without initial -> index 2
// withInitial -> 30 | withoutInitial -> 30

// ---- ANSWER ----
// Without an initial value, the first element becomes the accumulator and the loop starts at index 1.
