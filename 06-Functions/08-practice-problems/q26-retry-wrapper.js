/* =============================================================
   06-Functions / 08-practice-problems / Q26
   ============================================================= */

// ---- QUESTION ----
// Write a retry wrapper that calls a flaky function again a few times before finally giving up.

// ---- EXPLANATION ----
// The wrapper runs the function inside try/catch and, on failure, loops to try again.
// It needs a hard attempt limit, otherwise a permanently broken function loops forever.
// When the last attempt also fails, the wrapper must rethrow so the caller still learns about the failure.
// WHY: network calls fail for a second and then work, so blind retries turn noise into success.
// Common trap: swallowing the final error and returning undefined - the caller then treats a failure as data.

// ---- CODE ----
function withRetry(wrappedFunction, maxAttempts) {
  return function (...forwardedArguments) {
    let lastError = null;
    for (let attemptNumber = 1; attemptNumber <= maxAttempts; attemptNumber++) {
      try {
        const result = wrappedFunction(...forwardedArguments);
        console.log("attempt " + attemptNumber + " succeeded");
        return result;
      } catch (caughtError) {
        lastError = caughtError;
        console.log("attempt " + attemptNumber + " failed ->", caughtError.message);
      }
    }
    throw new Error("gave up after " + maxAttempts + " attempts: " + lastError.message);
  };
}

let flakyCallCount = 0;
function fetchUserRecord(userId) {
  flakyCallCount++;
  if (flakyCallCount < 3) {
    throw new Error("connection reset");
  }
  return { userId, userName: "Soumya" };
}

const fetchWithRetry = withRetry(fetchUserRecord, 5);
console.log("result ->", fetchWithRetry(42));

function alwaysBroken() {
  throw new Error("service is down");
}

const brokenWithRetry = withRetry(alwaysBroken, 3);
try {
  brokenWithRetry();
} catch (caughtError) {
  console.log("caller still sees the failure ->", caughtError.message);
}

// ---- OUTPUT ----
// attempt 1 failed -> connection reset
// attempt 2 failed -> connection reset
// attempt 3 succeeded
// result -> { userId: 42, userName: 'Soumya' }
// attempt 1 failed -> service is down
// attempt 2 failed -> service is down
// attempt 3 failed -> service is down
// caller still sees the failure -> gave up after 3 attempts: service is down

// ---- ANSWER ----
// Loop up to maxAttempts inside try/catch, returning on the first success.
// Rethrow after the last attempt so a permanent failure is never mistaken for a valid result.
