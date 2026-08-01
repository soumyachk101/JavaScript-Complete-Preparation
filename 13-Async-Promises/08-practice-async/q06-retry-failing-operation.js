/* =============================================================
   13-Async-Promises / 08-practice-async / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you retry an operation that sometimes fails, up to a fixed number of
// attempts, before finally giving up?

// ---- EXPLANATION ----
// Wrap the call in a loop that awaits the operation inside a try/catch. A
// success returns immediately; a failure is swallowed and the loop tries
// again, up to a maximum attempt count. If every attempt fails, the last
// error is re-thrown so the caller still finds out. The trap is retrying
// forever with no limit, which turns a broken dependency into an infinite loop.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error(errorMessage)), milliseconds));
}

let attemptsSoFar = 0;
function flakyOperation() {
  attemptsSoFar += 1;
  if (attemptsSoFar < 3) {
    return failAfter(10, "temporary failure on attempt " + attemptsSoFar);
  }
  return delay(10, "payload from attempt " + attemptsSoFar);
}

async function retry(operation, maxAttempts) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const result = await operation();
      console.log("attempt " + attempt + " succeeded");
      return result;
    } catch (caughtError) {
      console.log("attempt " + attempt + " failed:", caughtError.message);
      lastError = caughtError;
    }
  }
  throw lastError;
}

async function main() {
  const result = await retry(flakyOperation, 5);
  console.log("final result:", result);
}

main().catch((caughtError) => console.log("gave up:", caughtError.message));

// ---- OUTPUT ----
// attempt 1 failed: temporary failure on attempt 1
// attempt 2 failed: temporary failure on attempt 2
// attempt 3 succeeded
// final result: payload from attempt 3

// ---- ANSWER ----
// A retry loop re-attempts the operation on failure up to a maximum count and
// re-throws the last error only if every attempt was exhausted.
