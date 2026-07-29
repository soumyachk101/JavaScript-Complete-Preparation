/* =============================================================
   05-Loops / 06-nested-loops / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you break out of both loops at once when a match is found?

// ---- EXPLANATION ----
// A plain break only stops the loop it sits in, so inside a nested loop it ends
// the inner loop and the outer loop happily starts the next pass.
// A label is a name written in front of a loop, and "break labelName" stops that
// labelled loop no matter how deep inside it the break statement appears.
// This is the clean way to stop a 2D search the moment the target is found,
// instead of using a found flag that has to be checked in both conditions.

// ---- CODE ----
const seatGrid = [
  ["taken", "taken", "free"],
  ["taken", "free", "taken"],
  ["free", "taken", "taken"],
];

let foundRowIndex = -1;
let foundColumnIndex = -1;

searchGrid: for (let rowIndex = 0; rowIndex < seatGrid.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < seatGrid[rowIndex].length; columnIndex++) {
    console.log("checking seat", rowIndex, columnIndex);
    if (seatGrid[rowIndex][columnIndex] === "free") {
      foundRowIndex = rowIndex;
      foundColumnIndex = columnIndex;
      break searchGrid;
    }
  }
}

console.log("first free seat at row", foundRowIndex, "column", foundColumnIndex);

// ---- OUTPUT ----
// checking seat 0 0
// checking seat 0 1
// checking seat 0 2
// first free seat at row 0 column 2

// ---- ANSWER ----
// Put a label before the outer loop and use "break labelName" inside the inner
// loop, which stops both loops immediately.
