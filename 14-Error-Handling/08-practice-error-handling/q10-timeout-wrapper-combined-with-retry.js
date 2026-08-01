/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you combine a timeout wrapper with a retry wrapper, so a slow call
// is cut off AND the whole thing is retried a few times before giving up?

// ---- EXPLANATION ----
// The two wrappers compose cleanly because they solve different problems:
// timeout bounds how long a SINGLE attempt is allowed to run, retry decides
// how many attempts to make overall. Wrap each attempt in the timeout, then
// wrap that whole thing in the retry loop.
// This is a common real pattern for flaky, sometimes-slow network calls: give
// each attempt a fair but limited amount of time, and try a few times before
// truly failing.
// The trap: retrying immediately after a timeout can hammer an already
// struggling service - a production version would add a delay between
// attempts, left out here to keep the example focused.

// ---- CODE ----
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function withTimeout(promise, ms) {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeoutPromise]);
}

async function retryAsync(operationFactory, maxAttempts) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operationFactory();
    } catch (error) {
      lastError = error;
      console.log(`attempt ${attempt} failed: ${error.message}`);
    }
  }
  throw new Error(`gave up after ${maxAttempts} attempts - ${lastError.message}`);
}

function makeSlowThenFastCall(slowAttempts) {
  let callCount = 0;
  return function attempt() {
    callCount += 1;
    const responseDelay = callCount <= slowAttempts ? 200 : 5;
    return withTimeout(delay(responseDelay, `data from attempt ${callCount}`), 30);
  };
}

async function main() {
  const call = makeSlowThenFastCall(2);
  const result = await retryAsync(call, 4);
  console.log("final result:", result);
}

main().catch((error) => console.log("gave up entirely:", error.message));

// ---- OUTPUT ----
// attempt 1 failed: timed out after 30ms
// attempt 2 failed: timed out after 30ms
// final result: data from attempt 3

// ---- ANSWER ----
// Wrap each attempt in a timeout, then wrap that in a retry loop - timeout
// bounds one attempt, retry bounds the whole operation.
