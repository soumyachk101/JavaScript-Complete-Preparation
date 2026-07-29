/* =============================================================
   05-Loops / 06-nested-loops / Q13
   ============================================================= */

// ---- QUESTION ----
// Why must the inner loop counter be reset on every outer pass, and what
// happens when it is not?

// ---- EXPLANATION ----
// The inner loop is supposed to start over from the beginning for each outer
// pass. If the counter is declared outside the outer loop and never reset, it
// keeps the value left over from the previous pass.
// Once that leftover value already fails the inner condition, the inner body
// never runs again, so only the very first outer pass produces any work.
// The fix is to declare the counter in the inner loop's own init section, which
// creates a fresh variable on every single outer pass.

// ---- CODE ----
console.log("Buggy version (counter declared outside):");
let sharedColumnIndex = 0;
for (let rowIndex = 1; rowIndex <= 3; rowIndex++) {
  let rowText = "row " + rowIndex + ":";
  for (; sharedColumnIndex < 3; sharedColumnIndex++) {
    rowText += " col" + sharedColumnIndex;
  }
  console.log(rowText);
}

console.log("Fixed version (counter declared in the inner loop):");
for (let rowIndex = 1; rowIndex <= 3; rowIndex++) {
  let rowText = "row " + rowIndex + ":";
  for (let columnIndex = 0; columnIndex < 3; columnIndex++) {
    rowText += " col" + columnIndex;
  }
  console.log(rowText);
}

// ---- OUTPUT ----
// Buggy version (counter declared outside):
// row 1: col0 col1 col2
// row 2:
// row 3:
// Fixed version (counter declared in the inner loop):
// row 1: col0 col1 col2
// row 2: col0 col1 col2
// row 3: col0 col1 col2

// ---- ANSWER ----
// A counter that lives outside the outer loop keeps its finished value, so the
// inner body runs only once; declaring it inside the inner loop resets it every pass.
