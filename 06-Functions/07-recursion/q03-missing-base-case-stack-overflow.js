/* =============================================================
   06-Functions / 07-recursion / Q03
   ============================================================= */

// ---- QUESTION ----
// What error does JavaScript throw when a recursive function has no base case, and how do you catch it?

// ---- EXPLANATION ----
// Every function call takes a frame on the call stack; the stack's size is limited.
// Without a base case, frames keep piling up until the stack fills and throws a RangeError.
// This is known as "Maximum call stack size exceeded", meaning stack overflow.
// WHY: it's important to understand that infinite recursion crashes, it doesn't hang silently.
// Common bug: the error message text varies by Node version, so checking `.name` is safer.

// ---- CODE ----
function infiniteRecursion(depthCounter) {
  return infiniteRecursion(depthCounter + 1); // no base case, on purpose
}

try {
  infiniteRecursion(1);
} catch (caughtError) {
  console.log("Caught error name: " + caughtError.name);
  console.log("Is it a RangeError? " + (caughtError instanceof RangeError));
}

console.log("Program is still alive because we caught the error");

// ---- OUTPUT ----
// Caught error name: RangeError
// Is it a RangeError? true
// Program is still alive because we caught the error

// ---- ANSWER ----
// Without a base case, recursion fills the call stack and throws a RangeError.
// Checking `caughtError.name` in try/catch keeps it version-independent.
