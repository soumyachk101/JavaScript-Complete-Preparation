/* =============================================================
   05-Loops / 07-array-loop-methods / Q12
   ============================================================= */

// ---- QUESTION ----
// How does reduce work step by step when summing an array?

// ---- EXPLANATION ----
// reduce collapses an array into a SINGLE value. The callback receives
// (accumulator, currentValue), and whatever you return becomes the
// accumulator for the next step. The biggest trap: forgetting to return
// makes the accumulator undefined. If you give an initial value, the
// accumulator equals that value on the first step.

// ---- CODE ----
const numberList = [5, 10, 15];

const totalSum = numberList.reduce((runningTotal, currentNumber) => {
  console.log("acc =", runningTotal, "| current =", currentNumber);
  return runningTotal + currentNumber;
}, 0);

console.log("Total sum:", totalSum);

// ---- OUTPUT ----
// acc = 0 | current = 5
// acc = 5 | current = 10
// acc = 15 | current = 15
// Total sum: 30

// ---- ANSWER ----
// reduce = builds up an accumulator into a final value; the callback must return it.
