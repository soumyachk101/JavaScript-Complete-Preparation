/* =============================================================
   04-Conditionals / 05-switch-statement / Q23
   ============================================================= */

// ---- QUESTION ----
// How can a labeled break inside a switch exit an outer loop directly?

// ---- EXPLANATION ----
// Placing a label (like searchLoop:) before a loop lets you target it directly.
// Then writing `break searchLoop;` from inside the switch ends the entire loop.
// This way, there's no need to keep an extra flag variable.
// A labeled break is really useful in nested loops, but overusing it makes code complex.

// ---- CODE ----
const matrixRows = [
  [1, 2, 3],
  [4, 99, 6],
  [7, 8, 9]
];

let foundAtRow = -1;
let foundAtColumn = -1;

searchLoop:
for (let rowIndex = 0; rowIndex < matrixRows.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < matrixRows[rowIndex].length; columnIndex++) {
    const currentValue = matrixRows[rowIndex][columnIndex];
    console.log("looking at value =", currentValue);
    switch (currentValue) {
      case 99:
        foundAtRow = rowIndex;
        foundAtColumn = columnIndex;
        console.log("found 99 -> exited both loops with a labeled break");
        break searchLoop;
      default:
        break;
    }
  }
}

console.log("foundAtRow =", foundAtRow, "| foundAtColumn =", foundAtColumn);

// ---- OUTPUT ----
// looking at value = 1
// looking at value = 2
// looking at value = 3
// looking at value = 4
// looking at value = 99
// found 99 -> exited both loops with a labeled break
// foundAtRow = 1 | foundAtColumn = 1

// ---- ANSWER ----
// Labeling a loop and writing break labelName; from inside a switch ends the whole loop.
// This lets you break directly out of a nested loop without a flag variable.
