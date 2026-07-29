/* =============================================================
   07-Arrays / 01-array-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// Build a 2D array (an array of arrays), print the outer length, each row's
// length, and read a single cell with double bracket access.

// ---- EXPLANATION ----
// JavaScript has no separate 2D array type - we simply keep arrays inside an array.
// The outer length means the number of rows, and each row's own length means the number of columns,
// so rows can have different sizes (a jagged array), which is legal.
// To read a cell you need double brackets: seatGrid[1][2] means row 1, column 2.
// Trap 1: seatGrid.length is not the number of columns, it's the number of rows.
// Trap 2: doing new Array(3).fill([]) makes all three rows share the same array -
// use Array.from({length:3}, () => []) so each row is independent.

// ---- CODE ----
const seatGrid = [
  ["A1", "A2", "A3"],
  ["B1", "B2"],
  ["C1", "C2", "C3", "C4"],
];

console.log("row count ->", seatGrid.length);
for (let rowIndex = 0; rowIndex < seatGrid.length; rowIndex++) {
  const currentRow = seatGrid[rowIndex];
  console.log("row", rowIndex, "->", currentRow, "| column count ->", currentRow.length);
}

console.log("cell [1][1] ->", seatGrid[1][1]);
console.log("cell [1][2] missing ->", seatGrid[1][2]);

const sharedRows = new Array(3).fill([]);
sharedRows[0].push("oops");
console.log("shared rows trap ->", sharedRows);

const independentRows = Array.from({ length: 3 }, () => []);
independentRows[0].push("safe");
console.log("independent rows ->", independentRows);

// ---- OUTPUT ----
// row count -> 3
// row 0 -> [ 'A1', 'A2', 'A3' ] | column count -> 3
// row 1 -> [ 'B1', 'B2' ] | column count -> 2
// row 2 -> [ 'C1', 'C2', 'C3', 'C4' ] | column count -> 4
// cell [1][1] -> B2
// cell [1][2] missing -> undefined
// shared rows trap -> [ [ 'oops' ], [ 'oops' ], [ 'oops' ] ]
// independent rows -> [ [ 'safe' ], [], [] ]

// ---- ANSWER ----
// A 2D array is just an array of arrays; the outer length = rows, the inner length = columns.
// Creating rows with fill([]) makes all rows share the same reference.
