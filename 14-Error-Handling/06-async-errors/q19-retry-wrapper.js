/* =============================================================
   14-Error-Handling / 06-async-errors / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you write a wrapper that retries a failing async operation a few times
// before giving up?

// ---- EXPLANATION ----
// Loop up to maxAttempts times. Inside the loop, return await operation() in a
// try block so a success leaves the loop immediately.
// In the catch block, remember the error and let the loop run again.
// When the loop runs out, throw a final error that mentions the attempt count
// and the last reason, so the caller knows the retries were exhausted.
// The trap is swallowing the last error and returning undefined instead.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function makeFlakyCall(failuresBeforeSuccess) {
  let attemptCount = 0;
  return async function flakyCall() {
    attemptCount += 1;
    await delay(5);
    if (attemptCount <= failuresBeforeSuccess) {
      throw new Error("server busy on call " + attemptCount);
    }
    return "payload from call " + attemptCount;
  };
}

async function retry(operation, maxAttempts) {
  let lastError = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const value = await operation();
      console.log("succeeded after attempts:", attempt);
      return value;
    } catch (error) {
      lastError = error;
      console.log("attempt", attempt, "failed:", error.message);
    }
  }
  throw new Error(
    "gave up after " + maxAttempts + " attempts, last reason: " + lastError.message
  );
}

async function main() {
  console.log("result:", await retry(makeFlakyCall(2), 5));
  console.log("---");
  try {
    await retry(makeFlakyCall(10), 3);
  } catch (error) {
    console.log("caller saw:", error.message);
  }
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// A retry wrapper loops over try/await/catch, returns on the first success, and
// throws a summarising error once the attempts are exhausted.
