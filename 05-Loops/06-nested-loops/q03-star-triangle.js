/* =============================================================
   05-Loops / 06-nested-loops / Q03
   ============================================================= */

// ---- QUESTION ----
// Print a right-angled triangle of stars with 5 rows.

// ---- EXPLANATION ----
// Row 1 has 1 star, row 2 has 2 ... meaning the inner loop's condition
// depends on the outer loop's variable (innerIndex <= rowNumber).
// This is the actual key to pattern problems.
// "*".repeat(n) can also do this without an inner loop — both are shown below.

// ---- CODE ----
console.log("Using a nested loop:");
for (let rowNumber = 1; rowNumber <= 5; rowNumber++) {
  let rowText = "";
  for (let starIndex = 1; starIndex <= rowNumber; starIndex++) {
    rowText += "*";
  }
  console.log(rowText);
}

console.log("Using repeat() (shorter):");
for (let rowNumber = 1; rowNumber <= 5; rowNumber++) {
  console.log("*".repeat(rowNumber));
}

// ---- OUTPUT ----
// Using a nested loop:
// *
// **
// ***
// ****
// *****
// Using repeat() (shorter):
// *
// **
// ***
// ****
// *****

// ---- ANSWER ----
// Base the inner loop's condition on the outer variable: j <= i.
