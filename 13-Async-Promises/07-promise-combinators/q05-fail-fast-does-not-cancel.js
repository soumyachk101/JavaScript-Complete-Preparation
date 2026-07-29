/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q05
   ============================================================= */

// ---- QUESTION ----
// When Promise.all rejects early, are the remaining promises cancelled?

// ---- EXPLANATION ----
// No. "Fail fast" only describes when the combined promise settles; the other
// promises keep running to completion in the background.
// JavaScript promises have no built-in cancellation, so the pending work still
// finishes and any side effects it has still happen.
// Below, the slow task logs its own completion after the catch block has already
// printed the error.
// Trap: assuming an early rejection stops timers, writes or fetches - it does
// not, you need AbortController or your own flag for that.

// ---- CODE ----
function delayWithLog(milliseconds, taskName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("background task still finished:", taskName);
      resolve(taskName);
    }, milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  try {
    await Promise.all([
      failAfter(20, "validation failed"),
      delayWithLog(80, "audit-log-write"),
    ]);
  } catch (caughtError) {
    console.log("caught early:", caughtError.message);
  }
  console.log("catch block done, but a task is still pending");
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Nothing is cancelled - the other promises run to completion, their results are
// just ignored by Promise.all.
