/* =============================================================
   05-Loops / 06-nested-loops / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Print a hollow square of size 4 (stars on the border, spaces inside),
// then print a number triangle where each row shows 1..rowNumber.

// ---- EXPLANATION ----
// For the hollow square, the border condition is:
//   first row (rowIndex === 0), last row (rowIndex === size - 1),
//   first column (columnIndex === 0), last column (columnIndex === size - 1)
// If ANY of these is true, print a star, otherwise a space.

// ---- CODE ----
const squareSize = 4;

console.log("Hollow square:");
for (let rowIndex = 0; rowIndex < squareSize; rowIndex++) {
  let rowText = "";

  for (let columnIndex = 0; columnIndex < squareSize; columnIndex++) {
    const isBorder =
      rowIndex === 0 ||
      rowIndex === squareSize - 1 ||
      columnIndex === 0 ||
      columnIndex === squareSize - 1;

    rowText += isBorder ? "*" : " ";
  }

  console.log(rowText);
}

console.log("Number triangle:");
for (let rowNumber = 1; rowNumber <= 4; rowNumber++) {
  let rowText = "";
  for (let currentNumber = 1; currentNumber <= rowNumber; currentNumber++) {
    rowText += currentNumber;
  }
  console.log(rowText);
}

// ---- OUTPUT ----
// Hollow square:
// ****
// *  *
// *  *
// ****
// Number triangle:
// 1
// 12
// 123
// 1234

// ---- ANSWER ----
// Border check: row 0, row size-1, column 0, column size-1 — any one true means a star.
