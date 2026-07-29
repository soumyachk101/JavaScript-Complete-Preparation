/* =============================================================
   14-Error-Handling / 06-async-errors / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you add exponential backoff to a retry loop?

// ---- EXPLANATION ----
// Hammering a struggling server every few milliseconds makes things worse, so
// each retry should wait longer than the last one.
// Exponential backoff multiplies a base wait by 2 for every failed attempt:
// factor 1, then 2, then 4, then 8.
// Skip the wait after the final attempt - there is nothing left to retry, so
// sleeping there only delays the error the caller is waiting for.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function makeUnstableEndpoint(failuresBeforeSuccess) {
  let callCount = 0;
  return async function callEndpoint() {
    callCount += 1;
    await delay(5);
    if (callCount <= failuresBeforeSuccess) {
      throw new Error("HTTP 503 on call " + callCount);
    }
    return "ok on call " + callCount;
  };
}

async function retryWithBackoff(operation, maxAttempts, baseDelayMs) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const value = await operation();
      console.log("succeeded after attempts:", attempt);
      return value;
    } catch (error) {
      console.log("attempt", attempt, "failed:", error.message);
      if (attempt === maxAttempts) {
        console.log("no attempts left, rethrowing");
        throw error;
      }
      const backoffFactor = 2 ** (attempt - 1);
      console.log("backing off before attempt", attempt + 1, "with factor", backoffFactor);
      await delay(baseDelayMs * backoffFactor);
    }
  }
}

async function main() {
  console.log("result:", await retryWithBackoff(makeUnstableEndpoint(3), 5, 5));
  console.log("---");
  try {
    await retryWithBackoff(makeUnstableEndpoint(9), 2, 5);
  } catch (error) {
    console.log("caller saw:", error.message);
  }
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Multiply the base wait by two after every failure and skip the wait after the
// last attempt, so retries spread out instead of piling on.
