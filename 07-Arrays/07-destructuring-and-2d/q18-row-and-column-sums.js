/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q18
   ============================================================= */

// ---- QUESTION ----
// For a matrix of monthly sales, calculate the total of every row, the total of
// every column, and the grand total.

// ---- EXPLANATION ----
// A row total is easy: each row is already an array, so reduce it directly.
// A column total needs the indexes flipped - you fix the column and walk the rows,
// reading matrix[rowIndex][columnIndex] for each row.
// The grand total is the sum of the row totals, which is also a good self-check:
// summing the column totals must give the exact same number.
// Trap: for column sums, loop bounds come from matrix.length for rows and from
// matrix[0].length for columns - swapping them reads past the end of a rectangle.

// ---- CODE ----
const salesMatrix = [
  [120, 90, 60],
  [200, 30, 10],
  [50, 75, 25],
];

console.log("Step 1 - salesMatrix:", salesMatrix);

const rowTotals = salesMatrix.map(function (currentRow) {
  return currentRow.reduce(function (runningTotal, cellValue) {
    return runningTotal + cellValue;
  }, 0);
});
console.log("Step 2 - rowTotals:", rowTotals);

const columnTotals = [];
for (let columnIndex = 0; columnIndex < salesMatrix[0].length; columnIndex++) {
  let columnSum = 0;
  for (let rowIndex = 0; rowIndex < salesMatrix.length; rowIndex++) {
    columnSum += salesMatrix[rowIndex][columnIndex];
  }
  columnTotals.push(columnSum);
}
console.log("Step 3 - columnTotals:", columnTotals);

const grandTotalFromRows = rowTotals.reduce(function (runningTotal, rowTotal) {
  return runningTotal + rowTotal;
}, 0);
const grandTotalFromColumns = columnTotals.reduce(function (runningTotal, columnTotal) {
  return runningTotal + columnTotal;
}, 0);
console.log("Step 4 - grand total from rows   :", grandTotalFromRows);
console.log("Step 4 - grand total from columns:", grandTotalFromColumns);
console.log("Step 4 - the two agree?", grandTotalFromRows === grandTotalFromColumns);

console.log("Step 5 - report");
salesMatrix.forEach(function (currentRow, rowIndex) {
  console.log("  row " + rowIndex + ": " + currentRow.join(" + ") + " = " + rowTotals[rowIndex]);
});

// ---- OUTPUT ----
// Step 1 - salesMatrix: [ [ 120, 90, 60 ], [ 200, 30, 10 ], [ 50, 75, 25 ] ]
// Step 2 - rowTotals: [ 270, 240, 150 ]
// Step 3 - columnTotals: [ 370, 195, 95 ]
// Step 4 - grand total from rows   : 660
// Step 4 - grand total from columns: 660
// Step 4 - the two agree? true
// Step 5 - report
//   row 0: 120 + 90 + 60 = 270
//   row 1: 200 + 30 + 10 = 240
//   row 2: 50 + 75 + 25 = 150

// ---- ANSWER ----
// Row totals come from reducing each row; column totals fix the column index and
// walk the rows. Both sets must add up to the same grand total.
