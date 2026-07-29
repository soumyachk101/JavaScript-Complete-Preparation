/* =============================================================
   07-Arrays / 01-array-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// Build a 2D array (an array of arrays), print the outer length, each row's
// length, and read a single cell with double bracket access.

// ---- BEKKHA (Bangla) ----
// JavaScript-e alada 2D array nei - amra array-er bhitor array rakhi, byas.
// Baire-r length mane row sonkha, ar protita row-er nijer length mane column sonkha,
// tai row gulo alada maper hote pare (jagged array), eta legal.
// Cell porte hoy dui bracket: seatGrid[1][2] mane row 1, column 2.
// Trap 1: seatGrid.length column sonkha noy, row sonkha.
// Trap 2: new Array(3).fill([]) korle tinta row ek-i array share kore -
// Array.from({length:3}, () => []) use korle protita row alada hoy.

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

// ---- UTTOR (short answer) ----
// 2D array mane array-er bhitor array; baire length = row, bhitore length = column.
// fill([]) diye row banale shob row ek-i reference share kore.
