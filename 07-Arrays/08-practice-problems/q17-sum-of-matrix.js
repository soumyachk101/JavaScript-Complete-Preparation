/* =============================================================
   07-Arrays / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Add up every number in a 2D array (a matrix) such as
// [[1, 2, 3], [4, 5, 6], [7, 8, 9]]. Do it with flat() and again with plain
// nested loops.

// ---- EXPLANATION ----
// A matrix is just an array whose elements happen to be arrays, so there are two
// honest ways to walk it.
// flat() collapses one level, turning the rows into a single list of numbers,
// after which reduce sums it exactly like any flat array - short and declarative.
// Nested loops keep the row and column indexes available, which you need the
// moment the task becomes "sum the diagonal" or "sum each column".
// Edge case: rows are allowed to be ragged (different lengths), which is why the
// inner loop must use row.length and never a single hard-coded column count.
// An empty matrix must sum to 0, which reduce's initial value of 0 gives you.

// ---- CODE ----
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log("Step 1 - matrix rows ->", matrix.length, "columns in row 0 ->", matrix[0].length);

// Way 1 - flat() then reduce.
const sumWithFlat = matrix.flat().reduce(function (runningSum, currentNumber) {
  return runningSum + currentNumber;
}, 0);
console.log("Step 2 - matrix.flat() ->", matrix.flat());
console.log("Step 3 - sum with flat + reduce ->", sumWithFlat);

// Way 2 - nested loops, indexes in hand.
let sumWithLoops = 0;
for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < matrix[rowIndex].length; columnIndex++) {
    sumWithLoops += matrix[rowIndex][columnIndex];
  }
}
console.log("Step 4 - sum with nested loops ->", sumWithLoops);
console.log("Step 5 - both agree ->", sumWithFlat === sumWithLoops);

// Per-row sums, which the loop shape makes obvious:
const rowSums = matrix.map(function (currentRow) {
  return currentRow.reduce(function (runningSum, currentNumber) {
    return runningSum + currentNumber;
  }, 0);
});
console.log("Step 6 - sum of each row ->", rowSums);

// The diagonal needs both indexes, so flat() cannot help here:
let diagonalSum = 0;
for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
  diagonalSum += matrix[rowIndex][rowIndex];
}
console.log("Step 7 - diagonal sum ->", diagonalSum);

// A ragged matrix still works because the inner bound is per row:
const raggedMatrix = [[1], [2, 3], [4, 5, 6]];
console.log("Step 8 - ragged matrix sum ->", raggedMatrix.flat().reduce(function (runningSum, currentNumber) {
  return runningSum + currentNumber;
}, 0));

console.log("Step 9 - empty matrix sum ->", [].flat().reduce(function (runningSum, currentNumber) {
  return runningSum + currentNumber;
}, 0));

// A deeper nesting needs flat(Infinity), not flat():
const nestedDeeper = [[1, [2, 3]], [4]];
console.log("Step 10 - flat() leaves an array behind ->", JSON.stringify(nestedDeeper.flat()));
console.log("Step 11 - flat(Infinity) sum ->", nestedDeeper.flat(Infinity).reduce(function (runningSum, currentNumber) {
  return runningSum + currentNumber;
}, 0));

// ---- OUTPUT ----
// Step 1 - matrix rows -> 3 columns in row 0 -> 3
// Step 2 - matrix.flat() -> [
//   1, 2, 3, 4, 5,
//   6, 7, 8, 9
// ]
// Step 3 - sum with flat + reduce -> 45
// Step 4 - sum with nested loops -> 45
// Step 5 - both agree -> true
// Step 6 - sum of each row -> [ 6, 15, 24 ]
// Step 7 - diagonal sum -> 15
// Step 8 - ragged matrix sum -> 21
// Step 9 - empty matrix sum -> 0
// Step 10 - flat() leaves an array behind -> [1,[2,3],4]
// Step 11 - flat(Infinity) sum -> 10

// ---- ANSWER ----
// matrix.flat().reduce((sum, n) => sum + n, 0) is the short form; nested loops
// give the same total and keep rowIndex and columnIndex for index-aware work.
