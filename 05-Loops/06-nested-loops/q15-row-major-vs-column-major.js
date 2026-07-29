/* =============================================================
   05-Loops / 06-nested-loops / Q15
   ============================================================= */

// ---- QUESTION ----
// What is the difference between row-major and column-major traversal of the
// same 2D array?

// ---- EXPLANATION ----
// Row-major means the outer loop walks the rows and the inner loop walks the
// columns, so you read the whole first row before moving to the second.
// Column-major swaps the roles: the outer loop walks the columns and the inner
// loop walks the rows, so you read straight down each column instead.
// Both visit exactly the same cells and do the same amount of work, only the
// visiting order changes, which matters whenever the order affects the result.
// In column-major the cell is still read as matrix[rowIndex][columnIndex].

// ---- CODE ----
const numberMatrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

let rowMajorOrder = "";
for (let rowIndex = 0; rowIndex < numberMatrix.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < numberMatrix[rowIndex].length; columnIndex++) {
    rowMajorOrder += numberMatrix[rowIndex][columnIndex] + " ";
  }
}
console.log("row-major:", rowMajorOrder.trim());

let columnMajorOrder = "";
for (let columnIndex = 0; columnIndex < numberMatrix[0].length; columnIndex++) {
  for (let rowIndex = 0; rowIndex < numberMatrix.length; rowIndex++) {
    columnMajorOrder += numberMatrix[rowIndex][columnIndex] + " ";
  }
}
console.log("column-major:", columnMajorOrder.trim());

// ---- OUTPUT ----
// row-major: 1 2 3 4 5 6 7 8 9
// column-major: 1 4 7 2 5 8 3 6 9

// ---- ANSWER ----
// Row-major runs rows outside and columns inside, column-major runs columns
// outside and rows inside; the cells visited are the same, only the order differs.
