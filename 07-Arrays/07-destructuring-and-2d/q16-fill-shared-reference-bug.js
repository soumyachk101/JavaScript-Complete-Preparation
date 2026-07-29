/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q16
   ============================================================= */

// ---- QUESTION ----
// Build a grid with Array(3).fill(Array(3).fill(0)), write to one cell, and
// explain why a whole column of rows changes.

// ---- EXPLANATION ----
// The inner Array(3).fill(0) is evaluated ONCE, producing one single row array.
// fill() then stores that same reference into all three outer slots.
// So the grid does not hold three rows - it holds one row listed three times.
// Writing grid[0][1] writes into the only row that exists, so every row shows it.
// Trap: console.log looks perfectly correct until the first write, which is why
// this bug is usually found much later. fill(0) on a flat array of numbers is fine;
// the danger only appears when the fill value is an object or an array.

// ---- CODE ----
const brokenGrid = Array(3).fill(Array(3).fill(0));

console.log("Step 1 - looks fine:", brokenGrid);
console.log("Step 2 - row 0 and row 1 are the same object?", brokenGrid[0] === brokenGrid[1]);

brokenGrid[0][1] = 5;
console.log("Step 3 - wrote only to brokenGrid[0][1]:", brokenGrid);

// The fix: build each row separately so each one is a new array
const fixedGrid = Array.from({ length: 3 }, function () {
  return Array(3).fill(0);
});
console.log("Step 4 - rows are separate?", fixedGrid[0] !== fixedGrid[1]);

fixedGrid[0][1] = 5;
console.log("Step 4 - only one cell changed:", fixedGrid);

// map over a filled array works too, because map calls the callback per element
const mappedGrid = Array(3).fill(null).map(function () {
  return Array(3).fill(0);
});
mappedGrid[2][0] = 9;
console.log("Step 5 - map version:", mappedGrid);

// The same trap with plain objects
const sharedSlots = Array(2).fill({ used: false });
sharedSlots[0].used = true;
console.log("Step 6 - both objects changed:", sharedSlots);

// ---- OUTPUT ----
// Step 1 - looks fine: [ [ 0, 0, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ]
// Step 2 - row 0 and row 1 are the same object? true
// Step 3 - wrote only to brokenGrid[0][1]: [ [ 0, 5, 0 ], [ 0, 5, 0 ], [ 0, 5, 0 ] ]
// Step 4 - rows are separate? true
// Step 4 - only one cell changed: [ [ 0, 5, 0 ], [ 0, 0, 0 ], [ 0, 0, 0 ] ]
// Step 5 - map version: [ [ 0, 0, 0 ], [ 0, 0, 0 ], [ 9, 0, 0 ] ]
// Step 6 - both objects changed: [ { used: true }, { used: true } ]

// ---- ANSWER ----
// fill() stores one single reference in every slot, so all "rows" are one row.
// Build rows with Array.from or .map so each callback returns a brand new array.
