/* =============================================================
   03-Operators / 01-arithmetic / Q01
   ============================================================= */

// ---- QUESTION ----
// What do the five basic arithmetic operators + - * / % do in JavaScript?

// ---- EXPLANATION ----
// JavaScript has one number type, so + - * / all work on integers and decimals
// alike and always produce a number (never an integer-only result).
// Division does NOT truncate: 7 / 2 is 3.5, not 3.
// The % operator is the remainder left after division, not a percent sign.
// The ** operator raises a number to a power.

// ---- CODE ----
const firstNumber = 7;
const secondNumber = 2;

console.log("addition       :", firstNumber + secondNumber);
console.log("subtraction    :", firstNumber - secondNumber);
console.log("multiplication :", firstNumber * secondNumber);
console.log("division       :", firstNumber / secondNumber);
console.log("remainder      :", firstNumber % secondNumber);
console.log("exponent       :", firstNumber ** secondNumber);

// Division never truncates on its own - this surprises people from C or Java.
const totalSlices = 10;
const numberOfPeople = 4;
console.log("slices per person:", totalSlices / numberOfPeople);

// ---- OUTPUT ----
// addition       : 9
// subtraction    : 5
// multiplication : 14
// division       : 3.5
// remainder      : 1
// exponent       : 49
// slices per person: 2.5

// ---- ANSWER ----
// + - * / % ** all return numbers; division keeps the decimal part instead of
// truncating it.
