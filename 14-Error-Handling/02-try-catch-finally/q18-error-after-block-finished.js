/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q18
   ============================================================= */

// ---- QUESTION ----
// Why can a try/catch never catch an error that happens after the block has
// already finished?

// ---- EXPLANATION ----
// try/catch is bound to a stretch of time on the call stack, not to a piece
// of source code. It protects only what runs while the block is active.
// Registering a callback is instant, so the block ends immediately and the
// protection is gone before the callback ever runs.
// The rule: error handling has to sit where the work actually happens, which
// for callbacks means inside the callback.

// ---- CODE ----
function scheduleWork(label, delayMilliseconds) {
  setTimeout(() => {
    try {
      throw new Error("late failure in " + label);
    } catch (error) {
      console.log("handled where it actually happened:", error.message);
    }
  }, delayMilliseconds);
  console.log("scheduled:", label);
}

let surroundingCatchRan = false;

try {
  scheduleWork("job-a", 10);
  console.log("the try block is already finished here");
} catch (error) {
  surroundingCatchRan = true;
}

console.log("synchronous part done");

setTimeout(() => {
  console.log("surrounding catch ever ran?", surroundingCatchRan);
}, 40);

// ---- OUTPUT ----
// scheduled: job-a
// the try block is already finished here
// synchronous part done
// handled where it actually happened: late failure in job-a
// surrounding catch ever ran? false

// ---- ANSWER ----
// A try block only guards the code running inside it right now, so work that
// runs later must carry its own try/catch.
