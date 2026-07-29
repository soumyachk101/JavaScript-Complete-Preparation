/* =============================================================
   05-Loops / 06-nested-loops / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you transpose a matrix with nested loops?

// ---- EXPLANATION ----
// Transposing means turning every row into a column, so the value that sits at
// position [rowIndex][columnIndex] must end up at [columnIndex][rowIndex].
// The result has swapped dimensions: a 2 by 3 matrix becomes a 3 by 2 matrix,
// so the new rows must be created based on the original column count.
// Writing into a fresh array instead of editing the original keeps the code
// simple and avoids overwriting a value before it has been copied.

// ---- CODE ----
const originalMatrix = [
  [1, 2, 3],
  [4, 5, 6],
];

const rowCount = originalMatrix.length;
const columnCount = originalMatrix[0].length;
const transposedMatrix = [];

for (let columnIndex = 0; columnIndex < columnCount; columnIndex++) {
  const newRow = [];
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
    newRow.push(originalMatrix[rowIndex][columnIndex]);
  }
  transposedMatrix.push(newRow);
}

console.log("original:");
for (const currentRow of originalMatrix) {
  console.log(currentRow.join(" "));
}

console.log("transposed:");
for (const currentRow of transposedMatrix) {
  console.log(currentRow.join(" "));
}

// ---- OUTPUT ----
// original:
// 1 2 3
// 4 5 6
// transposed:
// 1 4
// 2 5
// 3 6

// ---- ANSWER ----
// Loop over the columns on the outside and the rows on the inside, copying
// original[rowIndex][columnIndex] into transposed[columnIndex][rowIndex].
