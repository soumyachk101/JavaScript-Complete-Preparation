/* =============================================================
   05-Loops / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Print a centered pyramid pattern of stars.

// ---- EXPLANATION ----
// A pyramid needs two things: spaces and stars. On row n, spaces =
// totalRow - n and stars = 2 * n - 1 (so the star count is always odd:
// 1, 3, 5...). Trap: forgetting the spaces makes the triangle lean to one
// side. Instead of memorizing this formula, sketch 3 rows on paper and
// you'll be able to derive it yourself.

// ---- CODE ----
const totalRow = 4;

for (let rowNumber = 1; rowNumber <= totalRow; rowNumber++) {
  const spaceCount = totalRow - rowNumber;
  const starCount = 2 * rowNumber - 1;
  console.log(" ".repeat(spaceCount) + "*".repeat(starCount));
}

// ---- OUTPUT ----
//    *
//   ***
//  *****
// *******

// ---- ANSWER ----
// On row n, spaces = totalRow - n, stars = 2n - 1.
