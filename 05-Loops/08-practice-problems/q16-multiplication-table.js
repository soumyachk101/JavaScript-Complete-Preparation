/* =============================================================
   05-Loops / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Print the multiplication table of 7, and a small 3x3 grid table.

// ---- EXPLANATION ----
// One table = a simple loop. Multiple tables = nested loops, where the
// outer loop is the ROW and the inner loop is the COLUMN. Trap: logging
// inside the inner loop for a grid puts everything on separate lines — so
// build the row's string first, then print it. padStart() keeps columns aligned.

// ---- CODE ----
const tableNumber = 7;
for (let multiplier = 1; multiplier <= 5; multiplier++) {
  console.log(tableNumber + " x " + multiplier + " = " + tableNumber * multiplier);
}

console.log("3x3 grid:");
for (let rowNumber = 1; rowNumber <= 3; rowNumber++) {
  let rowText = "";
  for (let columnNumber = 1; columnNumber <= 3; columnNumber++) {
    rowText += String(rowNumber * columnNumber).padStart(4, " ");
  }
  console.log(rowText);
}

// ---- OUTPUT ----
// 7 x 1 = 7
// 7 x 2 = 14
// 7 x 3 = 21
// 7 x 4 = 28
// 7 x 5 = 35
// 3x3 grid:
//    1   2   3
//    2   4   6
//    3   6   9

// ---- ANSWER ----
// One table = one loop; a grid = nested loops + a row string, aligned with padStart().
