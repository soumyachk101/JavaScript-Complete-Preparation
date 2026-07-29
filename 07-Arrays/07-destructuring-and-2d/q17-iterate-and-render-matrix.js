/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q17
   ============================================================= */

// ---- QUESTION ----
// Walk every cell of a matrix with nested loops, printing each cell together
// with its row and column index, then render the whole matrix as aligned rows.

// ---- EXPLANATION ----
// The outer loop moves down the rows, the inner loop moves across one row's columns.
// Always read the inner length from the CURRENT row, not from row 0, because rows
// are independent arrays and a jagged matrix has rows of different lengths.
// For display, join each row into a string - printing row by row is far easier to
// read than one giant nested dump.
// Trap: mixing up the two indexes silently transposes your logic, so name them
// rowIndex and columnIndex rather than i and j.

// ---- CODE ----
const seatMatrix = [
  ["A1", "A2", "A3"],
  ["B1", "B2", "B3"],
  ["C1", "C2", "C3"],
];

console.log("Step 1 - visiting every cell");
for (let rowIndex = 0; rowIndex < seatMatrix.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < seatMatrix[rowIndex].length; columnIndex++) {
    console.log("  [" + rowIndex + "][" + columnIndex + "] = " + seatMatrix[rowIndex][columnIndex]);
  }
}

console.log("Step 2 - rendering the grid, one line per row");
for (const currentRow of seatMatrix) {
  console.log("  " + currentRow.join(" | "));
}

console.log("Step 3 - rendering with a padded header");
const columnHeader = ["  "].concat(["c0", "c1", "c2"]).join("  ");
console.log(columnHeader);
seatMatrix.forEach(function (currentRow, rowIndex) {
  console.log("r" + rowIndex + "  " + currentRow.map(function (cellValue) {
    return cellValue.padEnd(2, " ");
  }).join("  "));
});

console.log("Step 4 - a jagged matrix still works");
const jaggedMatrix = [[1, 2, 3], [4], [5, 6]];
for (let rowIndex = 0; rowIndex < jaggedMatrix.length; rowIndex++) {
  console.log("  row " + rowIndex + " has " + jaggedMatrix[rowIndex].length + " cells: " + jaggedMatrix[rowIndex].join(","));
}

// ---- OUTPUT ----
// Step 1 - visiting every cell
//   [0][0] = A1
//   [0][1] = A2
//   [0][2] = A3
//   [1][0] = B1
//   [1][1] = B2
//   [1][2] = B3
//   [2][0] = C1
//   [2][1] = C2
//   [2][2] = C3
// Step 2 - rendering the grid, one line per row
//   A1 | A2 | A3
//   B1 | B2 | B3
//   C1 | C2 | C3
// Step 3 - rendering with a padded header
//     c0  c1  c2
// r0  A1  A2  A3
// r1  B1  B2  B3
// r2  C1  C2  C3
// Step 4 - a jagged matrix still works
//   row 0 has 3 cells: 1,2,3
//   row 1 has 1 cells: 4
//   row 2 has 2 cells: 5,6

// ---- ANSWER ----
// The outer loop walks rows and the inner loop walks that row's own columns.
// join() each row to render the grid as readable aligned lines.
