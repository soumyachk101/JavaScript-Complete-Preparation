/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens when a recursive function never reaches its base case, and can
// you catch the result?

// ---- EXPLANATION ----
// Every call pushes a frame onto the call stack. Recursion with no base case
// keeps pushing until the stack runs out, and the engine throws a RangeError.
// It is a normal catchable exception, so try/catch handles it like any other.
// The exact wording of the message differs between engines and versions, so
// check error.name or instanceof RangeError, never the message text.
// The real fix is a base case or an iterative loop, not a catch block.

// ---- CODE ----
function countUpForever(depth) {
  return countUpForever(depth + 1);
}

try {
  countUpForever(0);
} catch (error) {
  console.log("caught     :", error.name);
  console.log("constructor:", error.constructor.name);
  console.log("is a RangeError:", error instanceof RangeError);
}

function countUpWithBaseCase(depth, limit) {
  if (depth >= limit) return depth;
  return countUpWithBaseCase(depth + 1, limit);
}

console.log("with a base case:", countUpWithBaseCase(0, 100));

// ---- OUTPUT ----
// caught     : RangeError
// constructor: RangeError
// is a RangeError: true
// with a base case: 100

// ---- ANSWER ----
// Endless recursion overflows the call stack and throws a catchable RangeError;
// the cure is a base case, not a try/catch.
