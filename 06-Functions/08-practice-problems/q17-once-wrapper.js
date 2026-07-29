/* =============================================================
   06-Functions / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Write a `once` higher-order function that wraps any function so the wrapped
// version runs only on the first call and returns the cached result afterwards.

// ---- EXPLANATION ----
// Keep two things in a closure: a `hasRun` flag and `savedResult`.
// On the first call, the real function runs and the result is saved; on every
// call after that, the same saved result is returned -- no matter the arguments.
// Using `apply(this, callArguments)` keeps `this` correct even if used as an object method.
// Common bug: declaring the flag inside the wrapper -> it resets on every call.

// ---- CODE ----
function once(targetFunction) {
  let hasRun = false;
  let savedResult;

  return function (...callArguments) {
    if (!hasRun) {
      hasRun = true;
      savedResult = targetFunction.apply(this, callArguments);
    }
    return savedResult;
  };
}

let realCallCount = 0;
const initializeApp = once(function (appName) {
  realCallCount = realCallCount + 1;
  return "initialized " + appName;
});

console.log(initializeApp("dashboard"));
console.log(initializeApp("something-else"));
console.log(initializeApp("another-try"));
console.log("real calls ->", realCallCount);

// ---- OUTPUT ----
// initialized dashboard
// initialized dashboard
// initialized dashboard
// real calls -> 1

// ---- ANSWER ----
// Keep a flag and result in a closure, returning only the cached value after the first call.
// The flag must be declared OUTSIDE the returned function.
