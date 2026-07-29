/* =============================================================
   06-Functions / 02-parameters-arguments / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you pass more arguments than the function declares?

// ---- EXPLANATION ----
// Passing extra arguments doesn't cause an error in JavaScript -- values beyond
// the named parameters are silently ignored.
// But they aren't completely lost -- they can be caught via the arguments
// object or a rest parameter.
// Common bug: passing a callback to an array method, like ["10","20"].map(parseInt) --
// map passes 3 arguments (value, index, array) and parseInt takes the second one
// as the radix, so the result is totally wrong.

// ---- CODE ----
function addTwoNumbers(firstNumber, secondNumber) {
  console.log("firstNumber:", firstNumber, "| secondNumber:", secondNumber);
  console.log("Total arguments actually received:", arguments.length);
  return firstNumber + secondNumber;
}

console.log("Result:", addTwoNumbers(10, 20, 30, 40));
console.log("Declared parameter count:", addTwoNumbers.length);

// The classic real-world bug -> map sends (value, index, array)
const numberStrings = ["10", "20", "30"];
console.log("WRONG  ->", numberStrings.map(parseInt));
console.log("RIGHT  ->", numberStrings.map(function (numberText) {
  return parseInt(numberText, 10);
}));

// Extra arguments are still reachable through the arguments object
function logAllScores(mainScore) {
  console.log("Named mainScore:", mainScore);
  console.log("All values passed:", Array.from(arguments));
}
logAllScores(90, 75, 60);

// ---- OUTPUT ----
// firstNumber: 10 | secondNumber: 20
// Total arguments actually received: 4
// Result: 30
// Declared parameter count: 2
// WRONG  -> [ 10, NaN, NaN ]
// RIGHT  -> [ 10, 20, 30 ]
// Named mainScore: 90
// All values passed: [ 90, 75, 60 ]

// ---- ANSWER ----
// Extra arguments are silently ignored, no error occurs, but they still exist in the arguments object.
// This is how hidden extra-argument bugs happen in places like map(parseInt).
