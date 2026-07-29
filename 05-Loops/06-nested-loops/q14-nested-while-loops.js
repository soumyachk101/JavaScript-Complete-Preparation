/* =============================================================
   05-Loops / 06-nested-loops / Q14
   ============================================================= */

// ---- QUESTION ----
// How do nested while loops work compared to nested for loops?

// ---- EXPLANATION ----
// A while loop keeps the three pieces of a for loop in separate places: the
// counter is declared before the loop, the condition sits in the parentheses,
// and the increment lives at the end of the body.
// In a nested while the inner counter must be created or reset inside the outer
// body, otherwise the second outer pass starts with a finished counter.
// Forgetting the inner increment is the other common mistake, because unlike a
// for loop nothing updates the counter automatically and the program hangs.

// ---- CODE ----
let rowNumber = 1;

while (rowNumber <= 3) {
  let rowText = "row " + rowNumber + ":";
  let columnNumber = 1;

  while (columnNumber <= 4) {
    rowText += " " + rowNumber * columnNumber;
    columnNumber++;
  }

  console.log(rowText);
  rowNumber++;
}

// ---- OUTPUT ----
// row 1: 1 2 3 4
// row 2: 2 4 6 8
// row 3: 3 6 9 12

// ---- ANSWER ----
// Nested while loops behave exactly like nested for loops, but you must reset the
// inner counter inside the outer body and increment it yourself in the inner body.
