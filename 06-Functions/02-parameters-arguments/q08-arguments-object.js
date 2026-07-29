/* =============================================================
   06-Functions / 02-parameters-arguments / Q08
   ============================================================= */

// ---- QUESTION ----
// What is the arguments object inside a regular function and what can it do?

// ---- EXPLANATION ----
// Inside a regular (non-arrow) function, there's an automatic local variable --
// arguments -- which holds ALL values passed at call time, whether or not
// parameters were declared for them.
// It's array-LIKE: it has index and length, but no map/filter/reduce.
// Common bug: writing arguments.map(...) and getting a TypeError. To make an
// actual array, use Array.from(arguments) or [...arguments].
// Modern code prefers rest parameters (...items), but you'll still see
// arguments constantly in older codebases.

// ---- CODE ----
function inspectArguments(firstScore) {
  console.log("Named firstScore:", firstScore);
  console.log("arguments.length:", arguments.length);
  console.log("arguments[2]:", arguments[2]);
  console.log("Is arguments a real array?", Array.isArray(arguments));

  // Convert to a real array to use array methods
  const scoreList = Array.from(arguments);
  console.log("As real array:", scoreList);
  console.log("Sum:", scoreList.reduce(function (runningTotal, oneScore) {
    return runningTotal + oneScore;
  }, 0));
}

inspectArguments(90, 75, 60, 45);

// Works even with zero declared parameters
function sumEverything() {
  let runningTotal = 0;
  for (let index = 0; index < arguments.length; index++) {
    runningTotal += arguments[index];
  }
  return runningTotal;
}
console.log("sumEverything(1, 2, 3, 4, 5):", sumEverything(1, 2, 3, 4, 5));
console.log("sumEverything() with no args:", sumEverything());

// The classic mistake
function averageScore() {
  try {
    return arguments.reduce(function (a, b) { return a + b; }, 0) / arguments.length;
  } catch (error) {
    return "Caught error: " + error.message;
  }
}
console.log("WRONG ->", averageScore(10, 20, 30));

// ---- OUTPUT ----
// Named firstScore: 90
// arguments.length: 4
// arguments[2]: 60
// Is arguments a real array? false
// As real array: [ 90, 75, 60, 45 ]
// Sum: 270
// sumEverything(1, 2, 3, 4, 5): 15
// sumEverything() with no args: 0
// WRONG -> Caught error: arguments.reduce is not a function

// ---- ANSWER ----
// arguments is an array-like object inside a regular function holding all passed values.
// To use array methods, convert it with Array.from(arguments) or [...arguments].
