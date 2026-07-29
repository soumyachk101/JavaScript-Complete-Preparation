/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when a recursive function never stops calling itself?

// ---- EXPLANATION ----
// Every call adds a frame to the call stack, and the stack has a limited size.
// A recursion with no base case keeps pushing frames until the engine throws
// RangeError: Maximum call stack size exceeded. This proves the stack is a
// real, finite resource, not an unlimited list. The trap is assuming the loop
// runs "forever" - it does not, it crashes, and a base case is what prevents it.

// ---- CODE ----
function countDownSafely(remainingSteps) {
  if (remainingSteps === 0) {
    return "done";
  }
  return countDownSafely(remainingSteps - 1);
}

console.log("bounded recursion result:", countDownSafely(100));

function recurseForever() {
  return recurseForever();
}

try {
  recurseForever();
} catch (stackError) {
  console.log("error name:", stackError.name);
  console.log("error message:", stackError.message);
  console.log("stack is a finite resource:", stackError instanceof RangeError);
}

console.log("program continued after catching the overflow");

// ---- OUTPUT ----
// bounded recursion result: done
// error name: RangeError
// error message: Maximum call stack size exceeded
// stack is a finite resource: true
// program continued after catching the overflow

// ---- ANSWER ----
// Unbounded recursion fills the call stack and throws a RangeError; a base case
// is what keeps the stack from overflowing.
