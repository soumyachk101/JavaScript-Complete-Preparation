/* =============================================================
   05-Loops / 06-nested-loops / Q02
   ============================================================= */

// ---- QUESTION ----
// Print a multiplication table for 1 to 3 (each up to 5) using nested loops.

// ---- EXPLANATION ----
// Outer loop = which table (1, 2, 3)
// Inner loop = how far to go (1 to 5)
// Each row is accumulated into a string and printed once — otherwise each
// multiplication would go on a separate line.

// ---- CODE ----
for (let tableNumber = 1; tableNumber <= 3; tableNumber++) {
  let rowText = "";

  for (let multiplier = 1; multiplier <= 5; multiplier++) {
    rowText += tableNumber + "x" + multiplier + "=" + tableNumber * multiplier + "  ";
  }

  console.log(rowText);
}

// ---- OUTPUT ----
// 1x1=1  1x2=2  1x3=3  1x4=4  1x5=5
// 2x1=2  2x2=4  2x3=6  2x4=8  2x5=10
// 3x1=3  3x2=6  3x3=9  3x4=12  3x5=15

// ---- ANSWER ----
// Outer = which table, inner = how far to go. Accumulate the row into a string and print it.
