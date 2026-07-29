/* =============================================================
   05-Loops / 07-array-loop-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// When should you NOT use reduce?

// ---- EXPLANATION ----
// reduce is powerful, but hard to read. If the task can be done in one line
// with map / filter / find / some, using reduce is over-engineering.
// Also, accumulating an array or object with spread becomes O(n^2).
// Rule: only use reduce when you genuinely need to collapse into a single
// value (sum, max, group); otherwise use the named method.

// ---- CODE ----
const numberList = [4, 9, 2, 7];

// Bad: using reduce to filter
const evenViaReduce = numberList.reduce((collected, currentNumber) => {
  return currentNumber % 2 === 0 ? [...collected, currentNumber] : collected;
}, []);

// Good: filter already exists for this
const evenViaFilter = numberList.filter((currentNumber) => currentNumber % 2 === 0);

console.log("using reduce:", evenViaReduce);
console.log("using filter:", evenViaFilter);

// a genuine use for reduce: we need a single value
const maximumNumber = numberList.reduce((best, cur) => (cur > best ? cur : best), numberList[0]);
console.log("correct use of reduce, max:", maximumNumber);

// ---- OUTPUT ----
// using reduce: [ 4, 2 ]
// using filter: [ 4, 2 ]
// correct use of reduce, max: 9

// ---- ANSWER ----
// If a named method (map/filter/find) exists, use that; reduce is only for
// collapsing into a single value.
