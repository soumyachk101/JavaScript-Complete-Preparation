/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does try/catch around setTimeout not catch an error thrown inside the
// callback?

// ---- EXPLANATION ----
// setTimeout only registers the callback and returns immediately, so the try
// block finishes long before the callback runs.
// When the timer fires later, the callback runs on a fresh call stack that no
// longer contains that try/catch, so the error escapes to the process level.
// Here process.on("uncaughtException") observes it without rethrowing, which
// keeps the exit code at 0; in a real program that error would crash Node.

// ---- CODE ----
process.on("uncaughtException", (error) => {
  console.log("process level handler saw:", error.message);
});

try {
  setTimeout(() => {
    throw new Error("thrown inside the timer callback");
  }, 10);
  console.log("try block finished before the timer fired:", true);
} catch (error) {
  console.log("this catch never runs:", error.message);
}

setTimeout(() => {
  console.log("program kept running after the escaped error:", true);
}, 40);

// ---- OUTPUT ----

// ---- ANSWER ----
// The callback runs later on a new call stack, so the surrounding try/catch is
// already gone and the error escapes to the process level instead.
