/* =============================================================
   07-Arrays / 05-reduce / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the correct way to compute an average with reduce(), and why is dividing inside wrong?

// ---- EXPLANATION ----
// Correct approach: first compute the total sum, then divide by the length just once at the end.
// Dividing inside the loop repeatedly divides the accumulated value - giving a wrong answer.
// If you want, you can divide only at the last step (checking index === array.length - 1).
// On an empty array, length is 0 -> 0/0 -> NaN, so check the length first.

// ---- CODE ----
const markList = [80, 90, 70, 60];

const totalMarks = markList.reduce(function (runningTotal, currentMark) {
  return runningTotal + currentMark;
}, 0);
const correctAverage = totalMarks / markList.length;

const wrongAverage = markList.reduce(function (runningTotal, currentMark) {
  return (runningTotal + currentMark) / 2;
}, 0);

const emptyMarks = [];
const safeAverage = emptyMarks.length === 0 ? 0 : emptyMarks.reduce(function (t, m) { return t + m; }, 0) / emptyMarks.length;

console.log("correctAverage ->", correctAverage);
console.log("dividing inside the loop ->", wrongAverage);
console.log("safeAverage on empty array ->", safeAverage);

// ---- OUTPUT ----
// correctAverage -> 75
// dividing inside the loop -> 63.75
// safeAverage on empty array -> 0

// ---- ANSWER ----
// Compute the sum first, then divide by the length; dividing inside the loop gives a wrong answer.
