/* =============================================================
   05-Loops / 04-break-continue / Q07
   ============================================================= */

// ---- QUESTION ----
// How can you avoid labels by using a function with `return`?

// ---- BEKKHA (Bangla) ----
// Nested loop-ta ekta function-e rakho. return puro function theke bere ashe,
// mane sob loop ek sathe thame — label lagbe na, ar code-o porte sohoj.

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
        return { rowIndex, columnIndex };     // duito loop-i sesh
      }
    }
  }
  return null;
}

console.log("target-item:", findItemLocation(productGrid, "target-item"));
console.log("nei emon item:", findItemLocation(productGrid, "laptop"));

// ---- OUTPUT ----
// target-item: { rowIndex: 1, columnIndex: 1 }
// nei emon item: null

// ---- UTTOR (short answer) ----
// Nested loop function-e rakho ar return koro — label-er cheye porishkar.
