/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q15
   ============================================================= */

// ---- QUESTION ----
// Build a 3 x 4 grid filled with zeros, where every row is genuinely its own
// array, and read and write a single cell by row and column.

// ---- EXPLANATION ----
// A 2D array in JavaScript is simply an array whose elements are arrays.
// Array.from({ length: rowCount }, callback) calls the callback once per row,
// so each row is created fresh and no two rows are the same object.
// grid[rowIndex][columnIndex] reads a cell: the first index picks the row.
// Trap: an out-of-range ROW gives undefined and then indexing it throws, while
// an out-of-range COLUMN on a valid row just gives undefined - two different failures.

// ---- CODE ----
const rowCount = 3;
const columnCount = 4;

const numberGrid = Array.from({ length: rowCount }, function () {
  return Array.from({ length: columnCount }, function () {
    return 0;
  });
});

console.log("Step 1 - fresh grid:", numberGrid);
console.log("Step 1 - rows:", numberGrid.length, "columns:", numberGrid[0].length);

console.log("Step 2 - each row is its own array?", numberGrid[0] !== numberGrid[1]);

numberGrid[1][2] = 7;
console.log("Step 3 - after writing one cell:", numberGrid);
console.log("Step 3 - read numberGrid[1][2]:", numberGrid[1][2]);

// Rows can be built from their own indexes
const multiplicationGrid = Array.from({ length: 3 }, function (unusedValue, rowIndex) {
  return Array.from({ length: 3 }, function (alsoUnused, columnIndex) {
    return (rowIndex + 1) * (columnIndex + 1);
  });
});
console.log("Step 4 - multiplication grid:", multiplicationGrid);

// The two ways an out-of-range index fails
console.log("Step 5 - column out of range:", numberGrid[0][99]);
try {
  console.log(numberGrid[99][0]);
} catch (err) {
  console.log("Step 5 - row out of range:", err.message);
}

// ---- OUTPUT ----
// Step 1 - fresh grid: [ [ 0, 0, 0, 0 ], [ 0, 0, 0, 0 ], [ 0, 0, 0, 0 ] ]
// Step 1 - rows: 3 columns: 4
// Step 2 - each row is its own array? true
// Step 3 - after writing one cell: [ [ 0, 0, 0, 0 ], [ 0, 0, 7, 0 ], [ 0, 0, 0, 0 ] ]
// Step 3 - read numberGrid[1][2]: 7
// Step 4 - multiplication grid: [ [ 1, 2, 3 ], [ 2, 4, 6 ], [ 3, 6, 9 ] ]
// Step 5 - column out of range: undefined
// Step 5 - row out of range: Cannot read properties of undefined (reading '0')

// ---- ANSWER ----
// Array.from({ length: n }, () => [...]) runs the callback per row, so every row
// is a separate array. Cells are read as grid[rowIndex][columnIndex].
