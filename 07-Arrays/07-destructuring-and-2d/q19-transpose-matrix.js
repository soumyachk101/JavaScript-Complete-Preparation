/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q19
   ============================================================= */

// ---- QUESTION ----
// Transpose a matrix so that every row becomes a column, and confirm that
// transposing twice returns the original shape.

// ---- EXPLANATION ----
// Transposing means result[columnIndex][rowIndex] = original[rowIndex][columnIndex].
// A 2 x 3 matrix therefore becomes a 3 x 2 matrix - the shape flips as well.
// The new matrix must have as many rows as the original had columns, so build it
// from original[0].length, not from original.length.
// Trap: transposing needs a rectangular matrix; a jagged one leaves holes, so
// either pad the rows first or accept undefined cells.

// ---- CODE ----
const originalMatrix = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log("Step 1 - original shape:", originalMatrix.length + " x " + originalMatrix[0].length);
console.log("Step 1 - originalMatrix:", originalMatrix);

function transposeMatrix(sourceMatrix) {
  return Array.from({ length: sourceMatrix[0].length }, function (unusedValue, columnIndex) {
    return sourceMatrix.map(function (currentRow) {
      return currentRow[columnIndex];
    });
  });
}

const transposedMatrix = transposeMatrix(originalMatrix);
console.log("Step 2 - transposed shape:", transposedMatrix.length + " x " + transposedMatrix[0].length);
console.log("Step 2 - transposedMatrix:", transposedMatrix);

console.log("Step 3 - original[0][2] and transposed[2][0]:", originalMatrix[0][2], transposedMatrix[2][0]);

const transposedTwice = transposeMatrix(transposedMatrix);
console.log("Step 4 - transposed twice:", transposedTwice);
console.log("Step 4 - matches original?", JSON.stringify(transposedTwice) === JSON.stringify(originalMatrix));

// A jagged matrix leaves undefined holes
const jaggedMatrix = [[1, 2, 3], [4, 5]];
console.log("Step 5 - jagged transposed:", transposeMatrix(jaggedMatrix));

// ---- OUTPUT ----
// Step 1 - original shape: 2 x 3
// Step 1 - originalMatrix: [ [ 1, 2, 3 ], [ 4, 5, 6 ] ]
// Step 2 - transposed shape: 3 x 2
// Step 2 - transposedMatrix: [ [ 1, 4 ], [ 2, 5 ], [ 3, 6 ] ]
// Step 3 - original[0][2] and transposed[2][0]: 3 3
// Step 4 - transposed twice: [ [ 1, 2, 3 ], [ 4, 5, 6 ] ]
// Step 4 - matches original? true
// Step 5 - jagged transposed: [ [ 1, 4 ], [ 2, 5 ], [ 3, undefined ] ]

// ---- ANSWER ----
// Transposing swaps the indexes: result[column][row] = original[row][column],
// so an n x m matrix becomes m x n and transposing twice restores the original.
