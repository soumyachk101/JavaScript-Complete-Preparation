/* =============================================================
   05-Loops / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Print a right-angled star triangle of 5 rows.

// ---- EXPLANATION ----
// This pattern needs nested loops: the outer loop counts ROWS, the inner
// loop counts the stars for that row. Trap: putting console.log inside the
// inner loop would put every star on a separate line. So build a string
// instead, and print it once the row is finished. Or use repeat() to
// finish it in one line.

// ---- CODE ----
const totalRow = 5;

for (let rowNumber = 1; rowNumber <= totalRow; rowNumber++) {
  let rowText = "";
  for (let starNumber = 1; starNumber <= rowNumber; starNumber++) {
    rowText += "*";
  }
  console.log(rowText);
}

console.log("using repeat():");
for (let rowNumber = 1; rowNumber <= 3; rowNumber++) {
  console.log("*".repeat(rowNumber));
}

// ---- OUTPUT ----
// *
// **
// ***
// ****
// *****
// using repeat():
// *
// **
// ***

// ---- ANSWER ----
// Build a string in the inner loop, print it once the row is finished.
