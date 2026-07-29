/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q17
   ============================================================= */

// ---- QUESTION ----
// What does toSorted() do, and how exactly is it different from sort()?

// ---- EXPLANATION ----
// toSorted() (ES2023) takes the same optional comparator as sort() but returns a
// brand new array and leaves the original completely alone.
// So [...list].sort(fn) and list.toSorted(fn) give the same result; toSorted just
// says the intent out loud and saves you the copy step.
// Both use the same engine sort - TimSort in V8 - so both are O(n log n) comparisons
// and both are stable for ties.
// Trap 1: toSorted() also returns a shallow copy, nested objects are still shared.
// Trap 2: it is new-ish, so old Node versions and old browsers will not have it -
// guard with a typeof check if you need to support them.

// ---- CODE ----
const temperatures = [31, 18, 44, 22];

const sortedCopy = temperatures.toSorted(function (firstTemp, secondTemp) {
  return firstTemp - secondTemp;
});

console.log("Step 1 - toSorted result ->", sortedCopy);
console.log("Step 2 - original after toSorted ->", temperatures);
console.log("Step 3 - is it the same array? ->", sortedCopy === temperatures);

const mutated = temperatures.sort(function (firstTemp, secondTemp) {
  return firstTemp - secondTemp;
});
console.log("Step 4 - after sort, original changed ->", temperatures);
console.log("Step 5 - sort returns the same array ->", mutated === temperatures);

const labels = ["delta", "alpha", "charlie"];
console.log("Step 6 - toSorted with no comparator ->", labels.toSorted());
console.log("Step 7 - original labels ->", labels);
console.log("Step 8 - is toSorted available here? ->", typeof [].toSorted === "function");

// ---- OUTPUT ----
// Step 1 - toSorted result -> [ 18, 22, 31, 44 ]
// Step 2 - original after toSorted -> [ 31, 18, 44, 22 ]
// Step 3 - is it the same array? -> false
// Step 4 - after sort, original changed -> [ 18, 22, 31, 44 ]
// Step 5 - sort returns the same array -> true
// Step 6 - toSorted with no comparator -> [ 'alpha', 'charlie', 'delta' ]
// Step 7 - original labels -> [ 'delta', 'alpha', 'charlie' ]
// Step 8 - is toSorted available here? -> true

// ---- ANSWER ----
// toSorted() returns a sorted copy and never touches the original, while sort()
// rearranges the array in place and returns that same array.
