/* =============================================================
   05-Loops / 06-nested-loops / Q04
   ============================================================= */

// ---- QUESTION ----
// Print a centered pyramid of stars with 4 rows.

// ---- BEKKHA (Bangla) ----
// Prottek row-e duita jinis lage:
//   space  = totalRows - rowNumber       (upore beshi, niche kom)
//   star   = 2 * rowNumber - 1           (1, 3, 5, 7 — bijor sonkhya)
// Ei duita formula mone rakhle jekono pyramid banano jay.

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

// ---- UTTOR (short answer) ----
// space = totalRows - row, star = 2 * row - 1.
