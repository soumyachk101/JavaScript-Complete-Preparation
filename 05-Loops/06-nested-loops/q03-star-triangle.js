/* =============================================================
   05-Loops / 06-nested-loops / Q03
   ============================================================= */

// ---- QUESTION ----
// Print a right-angled triangle of stars with 5 rows.

// ---- BEKKHA (Bangla) ----
// Row 1-e 1 ta star, row 2-e 2 ta ... mane inner loop-er condition outer
// loop-er variable-er upor nirbhor kore (innerIndex <= rowNumber).
// Eta-i pattern problem-er asol chabi.
// "*".repeat(n) diye inner loop chara-o kora jay — duitoi dekhano holo.

// ---- CODE ----
console.log("Nested loop diye:");
for (let rowNumber = 1; rowNumber <= 5; rowNumber++) {
  let rowText = "";
  for (let starIndex = 1; starIndex <= rowNumber; starIndex++) {
    rowText += "*";
  }
  console.log(rowText);
}

console.log("repeat() diye (choto):");
for (let rowNumber = 1; rowNumber <= 5; rowNumber++) {
  console.log("*".repeat(rowNumber));
}

// ---- OUTPUT ----
// Nested loop diye:
// *
// **
// ***
// ****
// *****
// repeat() diye (choto):
// (eki output)

// ---- UTTOR (short answer) ----
// Inner loop-er condition outer variable-er upor rakho: j <= i.
