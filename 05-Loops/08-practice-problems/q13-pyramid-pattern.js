/* =============================================================
   05-Loops / 08-practice-problems / Q13
   ============================================================= */

// ---- QUESTION ----
// Print a centered pyramid pattern of stars.

// ---- BEKKHA (Bangla) ----
// Pyramid-e duita jinis lage: space ar star. Row n-e space = totalRow - n
// ar star = 2 * n - 1 (tai star always bejor: 1, 3, 5...). Trap: space
// bhule gele triangle bake dike hele jabe. Ei formula mukhosto na kore
// khata-e 3 row eke dekho, tahole nijei ber korte parbe.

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

// ---- UTTOR (short answer) ----
// Row n-e space = totalRow - n, star = 2n - 1.
