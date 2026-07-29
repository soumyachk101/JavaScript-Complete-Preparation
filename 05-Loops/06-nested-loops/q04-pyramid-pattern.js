/* =============================================================
   05-Loops / 06-nested-loops / Q04
   ============================================================= */

// ---- QUESTION ----
// Print a centered pyramid of stars with 4 rows.

// ---- EXPLANATION ----
// Each row needs two things:
//   spaces = totalRows - rowNumber       (more at the top, fewer at the bottom)
//   stars  = 2 * rowNumber - 1           (1, 3, 5, 7 — odd numbers)
// Remember these two formulas and you can build any pyramid.

// ---- CODE ----
const totalRows = 4;

for (let rowNumber = 1; rowNumber <= totalRows; rowNumber++) {
  const spaceCount = totalRows - rowNumber;
  const starCount = 2 * rowNumber - 1;

  console.log(" ".repeat(spaceCount) + "*".repeat(starCount));
}

// ---- OUTPUT ----
//    *
//   ***
//  *****
// *******

// ---- ANSWER ----
// spaces = totalRows - row, stars = 2 * row - 1.
