/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens to the original error if the finally block throws its own error?

// ---- EXPLANATION ----
// Only one error can leave a function. If finally throws, that new error
// replaces the one that was already travelling outward.
// So a noisy cleanup step can hide the real cause of the failure, and the
// caller ends up debugging the wrong problem.
// The fix: wrap the risky cleanup in its own try/catch inside finally, or
// attach the original error with the cause option when you must rethrow.

// ---- CODE ----
function cleanupThatThrows() {
  try {
    throw new Error("original failure");
  } finally {
    throw new Error("failure while cleaning up");
  }
}

function cleanupThatProtectsTheOriginal() {
  try {
    throw new Error("original failure");
  } finally {
    try {
      throw new Error("failure while cleaning up");
    } catch (cleanupError) {
      console.log("cleanup problem logged, not rethrown:", cleanupError.message);
    }
  }
}

try {
  cleanupThatThrows();
} catch (error) {
  console.log("caller sees:", error.message);
}

try {
  cleanupThatProtectsTheOriginal();
} catch (error) {
  console.log("caller now sees:", error.message);
}

// ---- OUTPUT ----
// caller sees: failure while cleaning up
// cleanup problem logged, not rethrown: failure while cleaning up
// caller now sees: original failure

// ---- ANSWER ----
// An error thrown in finally overwrites the original one, so contain cleanup
// failures inside their own try/catch.
