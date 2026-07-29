/* =============================================================
   05-Loops / 06-nested-loops / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you print an inverted star triangle and a centered number pyramid
// using nested loops?

// ---- EXPLANATION ----
// The outer loop always decides the row, and the inner loop decides what goes
// inside that row. For an inverted triangle the star count shrinks as the row
// number grows, so the inner loop simply runs fewer times each pass.
// A centered pyramid needs two inner loops: the first one adds the leading
// spaces (height minus current row) and the second one adds the numbers.
// Building the row into a string first keeps the output free of trailing spaces.

// ---- CODE ----
const triangleHeight = 5;

console.log("Inverted star triangle:");
for (let rowIndex = triangleHeight; rowIndex >= 1; rowIndex--) {
  let rowText = "";
  for (let starIndex = 1; starIndex <= rowIndex; starIndex++) {
    rowText += "*";
  }
  console.log(rowText);
}

console.log("Number pyramid:");
for (let rowIndex = 1; rowIndex <= triangleHeight; rowIndex++) {
  let rowText = "";
  for (let spaceIndex = 1; spaceIndex <= triangleHeight - rowIndex; spaceIndex++) {
    rowText += " ";
  }
  for (let numberIndex = 1; numberIndex <= rowIndex; numberIndex++) {
    rowText += numberIndex;
  }
  console.log(rowText);
}

// ---- OUTPUT ----
// Inverted star triangle:
// *****
// ****
// ***
// **
// *
// Number pyramid:
//     1
//    12
//   123
//  1234
// 12345

// ---- ANSWER ----
// Let the outer loop pick the row and the inner loop fill it: a shrinking count
// gives an inverted triangle, and a spaces loop before a numbers loop centers a pyramid.
