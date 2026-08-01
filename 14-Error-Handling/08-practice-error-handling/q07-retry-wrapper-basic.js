/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you write a retry wrapper that calls a function again if it throws,
// up to a maximum number of attempts, before finally giving up?

// ---- EXPLANATION ----
// A retry wrapper calls the risky function inside a loop, inside a try/catch.
// On success it returns immediately; on failure it remembers the error and
// loops again, until it runs out of attempts - only then does it throw.
// This is useful for operations that fail sometimes but often succeed on a
// second try (a flaky network call, a lock that is briefly held elsewhere).
// The trap: retrying forever, or retrying something that will NEVER succeed
// (a bad password) just wastes time - always cap the attempts and rethrow.

// ---- CODE ----
function makeFlakyOperation(failuresBeforeSuccess) {
  let callCount = 0;
  return function flakyOperation() {
    callCount += 1;
    if (callCount <= failuresBeforeSuccess) {
      throw new Error(`attempt ${callCount} failed`);
    }
    return `succeeded on attempt ${callCount}`;
  };
}

function retry(fn, maxAttempts) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return fn();
    } catch (error) {
      lastError = error;
      console.log(`retry: attempt ${attempt} failed (${error.message})`);
    }
  }
  throw new Error(`retry: gave up after ${maxAttempts} attempts - ${lastError.message}`);
}

const succeedsOnThirdTry = makeFlakyOperation(2);
console.log("result:", retry(succeedsOnThirdTry, 5));

const alwaysFails = makeFlakyOperation(Infinity);
try {
  retry(alwaysFails, 3);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// retry: attempt 1 failed (attempt 1 failed)
// retry: attempt 2 failed (attempt 2 failed)
// result: succeeded on attempt 3
// retry: attempt 1 failed (attempt 1 failed)
// retry: attempt 2 failed (attempt 2 failed)
// retry: attempt 3 failed (attempt 3 failed)
// caught: retry: gave up after 3 attempts - attempt 3 failed

// ---- ANSWER ----
// Loop calling the risky function inside try/catch, return on success, and
// throw only after every attempt in the cap has failed.
