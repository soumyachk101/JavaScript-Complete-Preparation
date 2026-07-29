/* =============================================================
   05-Loops / 06-nested-loops / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you loop over a 2D array (matrix) and sum every element?

// ---- EXPLANATION ----
// The outer loop holds the row, the inner loop holds the column within that row.
// matrix[rowIndex][columnIndex] — first bracket is the row, second is the column.
// Writing it with for...of makes it even clearer (see the second version below).

// ---- CODE ----
const marksMatrix = [
  [80, 90, 70],
  [60, 65, 75],
];

let totalSum = 0;

for (let rowIndex = 0; rowIndex < marksMatrix.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < marksMatrix[rowIndex].length; columnIndex++) {
    totalSum += marksMatrix[rowIndex][columnIndex];
  }
}
console.log("sum using index:", totalSum);

let totalSumWithForOf = 0;
for (const currentRow of marksMatrix) {
  for (const currentMark of currentRow) {
    totalSumWithForOf += currentMark;
  }
}
console.log("sum using for...of:", totalSumWithForOf);

// ---- OUTPUT ----
// sum using index: 440
// sum using for...of: 440

// ---- ANSWER ----
// Outer = row, inner = column. matrix[row][column].
