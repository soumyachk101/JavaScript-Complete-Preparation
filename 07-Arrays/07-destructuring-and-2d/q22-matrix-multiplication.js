/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q22
   ============================================================= */

// ---- QUESTION ----
// Multiply two small matrices together and print the result as readable rows,
// checking first that their shapes are compatible.

// ---- EXPLANATION ----
// Cell [rowIndex][columnIndex] of the result is the dot product of that row of the
// left matrix with that column of the right matrix, so it needs three loops.
// The shapes must line up: an (n x m) matrix can only multiply an (m x p) matrix,
// and the result is (n x p) - the shared m disappears.
// Trap: matrix multiplication is not commutative, so leftMatrix times rightMatrix
// is usually not the same as rightMatrix times leftMatrix, and swapping the two
// can even be an illegal shape.

// ---- CODE ----
const leftMatrix = [
  [1, 2, 3],
  [4, 5, 6],
];
const rightMatrix = [
  [7, 8],
  [9, 10],
  [11, 12],
];

function multiplyMatrices(firstMatrix, secondMatrix) {
  if (firstMatrix[0].length !== secondMatrix.length) {
    throw new Error(
      "shapes do not line up: " +
        firstMatrix.length + "x" + firstMatrix[0].length + " times " +
        secondMatrix.length + "x" + secondMatrix[0].length
    );
  }
  return firstMatrix.map(function (currentRow) {
    return secondMatrix[0].map(function (unusedValue, columnIndex) {
      return currentRow.reduce(function (runningTotal, cellValue, sharedIndex) {
        return runningTotal + cellValue * secondMatrix[sharedIndex][columnIndex];
      }, 0);
    });
  });
}

console.log("Step 1 - leftMatrix is", leftMatrix.length + "x" + leftMatrix[0].length);
console.log("Step 1 - rightMatrix is", rightMatrix.length + "x" + rightMatrix[0].length);

const productMatrix = multiplyMatrices(leftMatrix, rightMatrix);
console.log("Step 2 - product shape:", productMatrix.length + "x" + productMatrix[0].length);

console.log("Step 3 - product rows");
productMatrix.forEach(function (currentRow) {
  console.log("  " + currentRow.map(function (cellValue) {
    return String(cellValue).padStart(5, " ");
  }).join(""));
});

console.log("Step 4 - checking cell [0][0] by hand:", 1 * 7 + 2 * 9 + 3 * 11);

// The other order has a different shape, and is a different answer
const reversedProduct = multiplyMatrices(rightMatrix, leftMatrix);
console.log("Step 5 - rightMatrix times leftMatrix shape:", reversedProduct.length + "x" + reversedProduct[0].length);

// Incompatible shapes are rejected
try {
  multiplyMatrices(leftMatrix, [[1, 2]]);
} catch (err) {
  console.log("Step 6 - caught error:", err.message);
}

// ---- OUTPUT ----
// Step 1 - leftMatrix is 2x3
// Step 1 - rightMatrix is 3x2
// Step 2 - product shape: 2x2
// Step 3 - product rows
//      58   64
//     139  154
// Step 4 - checking cell [0][0] by hand: 58
// Step 5 - rightMatrix times leftMatrix shape: 3x3
// Step 6 - caught error: shapes do not line up: 2x3 times 1x2

// ---- ANSWER ----
// Result cell [row][column] is the dot product of that row and that column, so an
// (n x m) times (m x p) multiplication gives an (n x p) matrix.
