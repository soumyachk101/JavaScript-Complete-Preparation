/* =============================================================
   06-Functions / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Predict the output: what do these hoisting puzzles print, and why?

// ---- EXPLANATION ----
// A function declaration is hoisted with its whole body, so it can be called before its own line.
// A `var` is hoisted but initialised to undefined, so reading it early gives undefined, not an error.
// A `let` or `const` is hoisted too, but sits in the temporal dead zone, so reading it early throws.
// WHY: interviewers use this to check whether you know hoisting moves declarations, not assignments.
// Common trap: assuming a function expression stored in `var` is callable early - the var holds undefined.

// ---- CODE ----
console.log("call a declaration before its line ->", addTwoNumbers(2, 3));
function addTwoNumbers(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

console.log("read a var before its line ->", varTotal);
var varTotal = 99;
console.log("read the same var after its line ->", varTotal);

try {
  console.log(letTotal);
} catch (caughtError) {
  console.log("read a let before its line ->", caughtError.constructor.name);
}
let letTotal = 99;

try {
  varFunction();
} catch (caughtError) {
  console.log("call a var function expression early ->", caughtError.message);
}
var varFunction = function () {
  return "ran";
};

// a declaration inside a block is scoped to that block in strict-ish modern code
function outerScopeCheck() {
  console.log("inner declaration is hoisted inside its own function ->", innerHelper());
  function innerHelper() {
    return "inner ran";
  }
}
outerScopeCheck();

// ---- OUTPUT ----
// call a declaration before its line -> 5
// read a var before its line -> undefined
// read the same var after its line -> 99
// read a let before its line -> ReferenceError
// call a var function expression early -> varFunction is not a function
// inner declaration is hoisted inside its own function -> inner ran

// ---- ANSWER ----
// Declarations are fully hoisted, `var` hoists as undefined, `let` and `const` throw in the temporal dead zone.
// A function stored in a `var` is undefined until the assignment line runs, so calling it early throws.
