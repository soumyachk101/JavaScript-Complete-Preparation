/* =============================================================
   05-Loops / 04-break-continue / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you break out of BOTH loops in a nested loop?

// ---- EXPLANATION ----
// Use a label: give a name before the loop (colon after the name), then
// write break labelName.
// In most cases this can be avoided anyway — wrapping the nested loop in a
// function and using return is often clearer (see the next question).

// ---- CODE ----
const productGrid = [
  ["pen", "book"],
  ["bag", "target-item"],
  ["shoe", "cap"],
];

let foundLocation = null;

searchLoop:
for (let rowIndex = 0; rowIndex < productGrid.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < productGrid[rowIndex].length; columnIndex++) {
    console.log("checking:", productGrid[rowIndex][columnIndex]);

    if (productGrid[rowIndex][columnIndex] === "target-item") {
      foundLocation = { rowIndex, columnIndex };
      break searchLoop;              // stops both loops
    }
  }
}

console.log("found at:", foundLocation);

// ---- OUTPUT ----
// checking: pen
// checking: book
// checking: bag
// checking: target-item
// found at: { rowIndex: 1, columnIndex: 1 }

// ---- ANSWER ----
// labelName: for (...) { for (...) { break labelName; } }
