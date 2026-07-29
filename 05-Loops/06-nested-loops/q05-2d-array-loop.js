/* =============================================================
   05-Loops / 06-nested-loops / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you loop over a 2D array (matrix) and sum every element?

// ---- BEKKHA (Bangla) ----
// Baire-r loop row dhore, bhitorer loop oi row-er column dhore.
// matrix[rowIndex][columnIndex] — prothom bracket row, dwitiyo bracket column.
// for...of diye likhle aro porishkar hoy (dwitiyo version dekho).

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
console.log("index diye sum:", totalSum);

let totalSumWithForOf = 0;
for (const currentRow of marksMatrix) {
  for (const currentMark of currentRow) {
    totalSumWithForOf += currentMark;
  }
}
console.log("for...of diye sum:", totalSumWithForOf);

// ---- OUTPUT ----
// index diye sum: 440
// for...of diye sum: 440

// ---- UTTOR (short answer) ----
// Outer = row, inner = column. matrix[row][column].
