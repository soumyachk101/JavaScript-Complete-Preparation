/* =============================================================
   06-Functions / 02-parameters-arguments / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when you pass more arguments than the function declares?

// ---- BEKKHA (Bangla) ----
// Extra argument pathale JavaScript kono error dey na -- named parameter er baire
// jei value gulo thake segulo silently ignore hoy.
// Kintu segulo puropuri hariye jay na -- arguments object ba rest parameter diye
// dhora jay.
// Common bug: array method e callback pathano, jemon ["10","20"].map(parseInt) --
// map 3 ta argument pathay (value, index, array) ar parseInt second ta ke radix
// hisebe niye nay, tai result totally wrong ase.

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

// ---- UTTOR (short answer) ----
// Extra argument silently ignore hoy, error hoy na, kintu arguments object e thake.
// Tai map(parseInt) er moto jaygay hidden extra argument bug toiri hoy.
