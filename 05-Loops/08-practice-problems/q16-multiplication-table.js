/* =============================================================
   05-Loops / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Print the multiplication table of 7, and a small 3x3 grid table.

// ---- BEKKHA (Bangla) ----
// Ekta table = ekta simple loop. Ekadhik table = nested loop, jekhane
// bahirer loop ROW ar bhitorer loop COLUMN. Trap: grid print korte gele
// bhitorer loop-e log korle sob alada line-e chole jabe — tai row-er
// string banao, tarpor print. padStart() diye column soja rakha jay.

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

// ---- UTTOR (short answer) ----
// Ek table = ek loop; grid = nested loop + row string, padStart() diye align.
