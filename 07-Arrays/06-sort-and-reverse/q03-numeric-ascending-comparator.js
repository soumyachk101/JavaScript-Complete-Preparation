/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you sort an array of numbers in ascending (small to large) order
// using a comparator function?

// ---- EXPLANATION ----
// For ascending order, write the comparator: (firstNumber - secondNumber).
// If firstNumber is smaller, the result is negative -> firstNumber goes first.
// If firstNumber is larger, the result is positive -> firstNumber goes later.
// The subtraction trick works because sort() only looks at the sign, not the value.
// Remember: negative floating point values work fine too, only the sign matters.

// ---- CODE ----
const examScores = [72, 5, 100, 5.5, -12, 40];

console.log("Step 1 - original examScores ->", examScores);

const ascendingScores = [...examScores].sort(function (firstScore, secondScore) {
  return firstScore - secondScore;
});
console.log("Step 2 - ascending ->", ascendingScores);

const arrowAscending = [...examScores].sort((firstScore, secondScore) => firstScore - secondScore);
console.log("Step 3 - same thing with arrow function ->", arrowAscending);

console.log("Step 4 - smallest ->", ascendingScores[0]);
console.log("Step 5 - largest ->", ascendingScores[ascendingScores.length - 1]);

// ---- OUTPUT ----
// Step 1 - original examScores -> [ 72, 5, 100, 5.5, -12, 40 ]
// Step 2 - ascending -> [ -12, 5, 5.5, 40, 72, 100 ]
// Step 3 - same thing with arrow function -> [ -12, 5, 5.5, 40, 72, 100 ]
// Step 4 - smallest -> -12
// Step 5 - largest -> 100

// ---- ANSWER ----
// Ascending sort = list.sort((firstNumber, secondNumber) => firstNumber - secondNumber).
// sort() only looks at the sign of the return value, so subtraction alone is enough.
