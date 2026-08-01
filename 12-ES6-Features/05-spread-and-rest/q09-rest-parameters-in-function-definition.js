/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q09
   ============================================================= */

// ---- QUESTION ----
// How do rest parameters work in a function definition, e.g.
// function sum(...numbers) { ... }, when called with varying argument counts?

// ---- EXPLANATION ----
// A rest parameter collects every remaining argument passed to a function
// into a single real array, no matter how many arguments are passed - zero,
// one, or a hundred. It looks like spread but does the opposite job: spread
// unpacks an array into arguments, rest packs arguments into an array.
// A rest parameter must be written with the same ...name syntax and always
// appears in the function's parameter list, never in a call.

// ---- CODE ----
function sumAll(...numbers) {
  return numbers.reduce((runningTotal, currentNumber) => runningTotal + currentNumber, 0);
}

console.log("sumAll()          :", sumAll());
console.log("sumAll(5)         :", sumAll(5));
console.log("sumAll(1, 2, 3)   :", sumAll(1, 2, 3));
console.log("sumAll(1..5)      :", sumAll(1, 2, 3, 4, 5));
console.log("Array.isArray(numbers) inside sumAll(1,2)?", Array.isArray((function (...numbers) { return numbers; })(1, 2)));

// ---- OUTPUT ----
// sumAll()          : 0
// sumAll(5)         : 5
// sumAll(1, 2, 3)   : 6
// sumAll(1..5)      : 15
// Array.isArray(numbers) inside sumAll(1,2)? true

// ---- ANSWER ----
// ...numbers in a function's parameter list gathers all passed-in arguments
// into a real array, working correctly regardless of how many are given.
