/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q15
   ============================================================= */

// ---- QUESTION ----
// Does a try/catch around setTimeout catch an error thrown inside the callback?

// ---- EXPLANATION ----
// No. setTimeout only registers the callback and returns immediately, so the
// try block finishes long before the timer fires.
// When the callback finally runs, the call stack is empty - the surrounding
// try/catch is gone, and the error becomes an uncaught exception.
// The fix is to put the try/catch inside the callback itself. A process-level
// uncaughtException handler is a last resort net, not a real error strategy.

// ---- CODE ----
process.on("uncaughtException", (error) => {
  console.log("process level guard caught:", error.message);
});

let surroundingCatchRan = false;

try {
  setTimeout(() => {
    throw new Error("thrown inside an unguarded timer callback");
  }, 0);
} catch (error) {
  surroundingCatchRan = true;
}

setTimeout(() => {
  console.log("did the surrounding catch run?", surroundingCatchRan);
  try {
    throw new Error("thrown inside a timer that guards itself");
  } catch (error) {
    console.log("the fix, catch inside the callback:", error.message);
  }
}, 20);

console.log("synchronous code finished first");

// ---- OUTPUT ----
// synchronous code finished first
// process level guard caught: thrown inside an unguarded timer callback
// did the surrounding catch run? false
// the fix, catch inside the callback: thrown inside a timer that guards itself

// ---- ANSWER ----
// A try/catch around setTimeout is already over when the callback runs, so
// the try/catch has to live inside the callback.
