/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you use Promise.race to put a timeout on a slow operation?

// ---- EXPLANATION ----
// Race the real work against a promise that rejects after the timeout window.
// Whichever settles first wins, so fast work returns its value and slow work
// produces a predictable timeout error you can catch.
// Clearing the timer afterwards matters in real code, otherwise a pending timer
// keeps the process alive longer than needed.
// Trap: the timed-out operation is not cancelled, it just stops being awaited.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function withTimeout(workPromise, timeoutMilliseconds, operationName) {
  let timeoutHandle;
  const timeoutPromise = new Promise((resolve, reject) => {
    timeoutHandle = setTimeout(() => {
      reject(new Error(operationName + " timed out after " + timeoutMilliseconds + "ms"));
    }, timeoutMilliseconds);
  });

  return Promise.race([workPromise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutHandle);
  });
}

async function main() {
  const fastValue = await withTimeout(delay(30, "quick-answer"), 100, "fast-call");
  console.log("fast call returned:", fastValue);

  try {
    const slowValue = await withTimeout(delay(300, "late-answer"), 80, "slow-call");
    console.log("never reached:", slowValue);
  } catch (caughtError) {
    console.log("slow call failed:", caughtError.message);
  }
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Race the work against a setTimeout-based rejection: fast work wins, slow work
// loses to a clean timeout error.
