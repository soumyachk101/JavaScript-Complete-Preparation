/* =============================================================
   06-Functions / 01-function-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// In a named function expression, where can the inner name be used?

// ---- EXPLANATION ----
// A named function expression is `const outer = function innerName() {}`.
// This `innerName` is only visible inside the function itself - not outside.
// It can be used for recursion internally, and gives a better name in stack traces.
// Bug: if someone tries to call `innerName()` from outside, they get a ReferenceError.

// ---- CODE ----
const calculateFactorial = function factorialHelper(currentNumber) {
  if (currentNumber <= 1) {
    return 1;
  }
  return currentNumber * factorialHelper(currentNumber - 1);
};

console.log("factorial 5 ->", calculateFactorial(5));
console.log("function name ->", calculateFactorial.name);

try {
  factorialHelper(3);
} catch (caughtError) {
  console.log("call from outside ->", caughtError.message);
}

// ---- OUTPUT ----
// factorial 5 -> 120
// function name -> factorialHelper
// call from outside -> factorialHelper is not defined

// ---- ANSWER ----
// The inner name only lives in the function's own scope, it's not accessible from outside.
