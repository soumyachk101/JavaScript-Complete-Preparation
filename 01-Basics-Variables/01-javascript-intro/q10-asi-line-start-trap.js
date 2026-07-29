/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q10
   ============================================================= */

// ---- QUESTION ----
// If you skip semicolons, why does a line that STARTS with [ or ( break your
// code?

// ---- EXPLANATION ----
// ASI only inserts a semicolon when the statement CANNOT continue onto the
// next line. But if a line starts with [ or (, it gets joined with the
// previous line -- treated as indexing or a function call. That's when a
// TypeError shows up. Fix: add a semicolon, or put one at the start of
// that line.

// ---- CODE ----
const brokenSnippet = [
  "let runningTotal = 5",
  "let numberList = [1, 2]",
  "[1, 2].forEach(function (eachNumber) { runningTotal += eachNumber })",
].join("\n");

try {
  eval(brokenSnippet);
} catch (thrownError) {
  console.log("Broken snippet threw:", thrownError.name);
}

let runningTotal = 5;
let numberList = [1, 2];
[1, 2].forEach(function (eachNumber) {
  runningTotal += eachNumber;
});
console.log("With semicolons runningTotal =", runningTotal);
console.log("numberList is still:", numberList);

// ---- OUTPUT ----
// Broken snippet threw: TypeError
// With semicolons runningTotal = 8
// numberList is still: [ 1, 2 ]

// ---- ANSWER ----
// A line starting with [ or ( gets joined with the previous line, so
// adding semicolons is the safe choice.
