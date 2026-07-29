/* =============================================================
   05-Loops / 02-while-loop / Q19
   ============================================================= */

// ---- QUESTION ----
// In nested while loops, why must the inner counter be reset on every outer pass?

// ---- EXPLANATION ----
// A for loop resets its counter automatically because the init runs each time
// the loop starts. With while loops there is no init, so the inner counter keeps
// whatever value it ended with on the previous outer pass.
// If it is not reset inside the outer body, the inner condition is already false
// on the second outer pass and the inner loop never runs again.
// The fix is one line: assign the starting value to the inner counter at the top
// of the outer body, before the inner loop.

// ---- CODE ----
console.log("correct version, inner counter reset each outer pass:");
let rowNumber = 1;
while (rowNumber <= 3) {
  let columnNumber = 1;
  let rowText = "";
  while (columnNumber <= 3) {
    rowText = rowText + rowNumber * columnNumber + " ";
    columnNumber++;
  }
  console.log("  row", rowNumber, ":", rowText.trim());
  rowNumber++;
}

console.log("buggy version, inner counter declared outside:");
let buggyRow = 1;
let buggyColumn = 1;
while (buggyRow <= 3) {
  let buggyText = "";
  while (buggyColumn <= 3) {
    buggyText = buggyText + buggyRow * buggyColumn + " ";
    buggyColumn++;
  }
  console.log("  row", buggyRow, ":", buggyText === "" ? "(empty)" : buggyText.trim());
  buggyRow++;
}

// ---- OUTPUT ----
// correct version, inner counter reset each outer pass:
//   row 1 : 1 2 3
//   row 2 : 2 4 6
//   row 3 : 3 6 9
// buggy version, inner counter declared outside:
//   row 1 : 1 2 3
//   row 2 : (empty)
//   row 3 : (empty)

// ---- ANSWER ----
// The inner counter keeps its final value from the previous pass, so without a
// reset inside the outer body the inner loop runs only once.
