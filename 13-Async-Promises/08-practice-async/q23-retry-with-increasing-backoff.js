/* =============================================================
   13-Async-Promises / 08-practice-async / Q23
   ============================================================= */

// ---- QUESTION ----
// A plain retry loop hammers a failing dependency immediately on every
// attempt - how do you make each retry wait a little longer than the last?

// ---- EXPLANATION ----
// Backoff means computing the wait time from the attempt number instead of
// using a fixed pause: a simple linear backoff multiplies a base delay by the
// attempt number, so attempt 1's retry waits less than attempt 2's. The delay
// only happens between attempts, never after the final failed one, since
// there is nothing left to wait for at that point.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error(errorMessage)), milliseconds));
}

let attemptsSoFar = 0;
function unreliableOperation() {
  attemptsSoFar += 1;
  if (attemptsSoFar < 3) {
    return failAfter(5, "network blip on attempt " + attemptsSoFar);
  }
  return delay(5, "payload from attempt " + attemptsSoFar);
}

async function retryWithBackoff(operation, maxAttempts, baseDelayMs) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const result = await operation();
      console.log("attempt " + attempt + " succeeded");
      return result;
    } catch (caughtError) {
      console.log("attempt " + attempt + " failed:", caughtError.message);
      if (attempt === maxAttempts) throw caughtError;
      const backoffDelayMs = baseDelayMs * attempt;
      console.log("waiting " + backoffDelayMs + "ms before retrying");
      await delay(backoffDelayMs);
    }
  }
}

async function main() {
  const result = await retryWithBackoff(unreliableOperation, 5, 10);
  console.log("final result:", result);
}

main().catch((caughtError) => console.log("gave up:", caughtError.message));

// ---- OUTPUT ----
// attempt 1 failed: network blip on attempt 1
// waiting 10ms before retrying
// attempt 2 failed: network blip on attempt 2
// waiting 20ms before retrying
// attempt 3 succeeded
// final result: payload from attempt 3

// ---- ANSWER ----
// Compute each wait from the attempt number (baseDelay * attempt) so retries
// spread out instead of hammering the dependency at a fixed interval.
