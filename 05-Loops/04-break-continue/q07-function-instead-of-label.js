/* =============================================================
   05-Loops / 04-break-continue / Q07
   ============================================================= */

// ---- QUESTION ----
// How can you avoid labels by using a function with `return`?

// ---- EXPLANATION ----
// Put the nested loop inside a function. return exits the whole function,
// meaning all loops stop together — no label needed, and the code is easier to read.

// ---- CODE ----
const productGrid = [
  ["pen", "book"],
  ["bag", "target-item"],
  ["shoe", "cap"],
];

function findItemLocation(grid, itemToFind) {
  for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
    for (let columnIndex = 0; columnIndex < grid[rowIndex].length; columnIndex++) {
      if (grid[rowIndex][columnIndex] === itemToFind) {
        return { rowIndex, columnIndex };     // both loops end
      }
    }
  }
  return null;
}

console.log("target-item:", findItemLocation(productGrid, "target-item"));
console.log("item that doesn't exist:", findItemLocation(productGrid, "laptop"));

// ---- OUTPUT ----
// target-item: { rowIndex: 1, columnIndex: 1 }
// item that doesn't exist: null

// ---- ANSWER ----
// Put the nested loop in a function and return — clearer than a label.
