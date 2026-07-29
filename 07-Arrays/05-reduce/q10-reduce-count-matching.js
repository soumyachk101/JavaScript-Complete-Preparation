/* =============================================================
   07-Arrays / 05-reduce / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you count how many students passed using reduce() instead of filter().length?

// ---- EXPLANATION ----
// We keep a counter in the accumulator and add 1 when the condition is satisfied.
// When the condition is false, we just return the accumulator unchanged.
// filter().length is more readable, but reduce() traverses the array only once.
// Converting a boolean to a number (condition ? 1 : 0) is a common trick.

// ---- CODE ----
const markList = [35, 78, 92, 40, 66];

const passCount = markList.reduce(function (runningCount, currentMark) {
  return currentMark >= 50 ? runningCount + 1 : runningCount;
}, 0);

const passCountWithFilter = markList.filter(function (currentMark) {
  return currentMark >= 50;
}).length;

console.log("passCount with reduce ->", passCount);
console.log("passCount with filter ->", passCountWithFilter);

// ---- OUTPUT ----
// passCount with reduce -> 3
// passCount with filter -> 3

// ---- ANSWER ----
// In reduce(), keeping a counter accumulator and adding 1 when the condition matches gives you the count.
