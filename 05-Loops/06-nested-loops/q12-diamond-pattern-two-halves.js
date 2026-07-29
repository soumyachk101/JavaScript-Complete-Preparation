/* =============================================================
   05-Loops / 06-nested-loops / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a diamond pattern from two nested loop halves?

// ---- EXPLANATION ----
// A diamond is just a growing pyramid stacked on top of a shrinking one, so it
// is written as two separate outer loops that share the same row-building rule.
// For a row of width position rowNumber the star count is 2 * rowNumber - 1 and
// the leading space count is height - rowNumber, which keeps the middle aligned.
// The top half counts rowNumber up from 1 to height, and the bottom half counts
// it down from height - 1 to 1 so the widest row is never printed twice.

// ---- CODE ----
const diamondHeight = 4;

function buildDiamondRow(rowNumber, height) {
  let rowText = "";
  for (let spaceIndex = 1; spaceIndex <= height - rowNumber; spaceIndex++) {
    rowText += " ";
  }
  for (let starIndex = 1; starIndex <= 2 * rowNumber - 1; starIndex++) {
    rowText += "*";
  }
  return rowText;
}

for (let rowNumber = 1; rowNumber <= diamondHeight; rowNumber++) {
  console.log(buildDiamondRow(rowNumber, diamondHeight));
}

for (let rowNumber = diamondHeight - 1; rowNumber >= 1; rowNumber--) {
  console.log(buildDiamondRow(rowNumber, diamondHeight));
}

// ---- OUTPUT ----
//    *
//   ***
//  *****
// *******
//  *****
//   ***
//    *

// ---- ANSWER ----
// Print an upward half (rowNumber 1 to height) then a downward half
// (height - 1 down to 1), both using spaces = height - rowNumber and stars = 2 * rowNumber - 1.
