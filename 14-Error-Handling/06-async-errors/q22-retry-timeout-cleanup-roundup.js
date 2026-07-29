/* =============================================================
   14-Error-Handling / 06-async-errors / Q22
   ============================================================= */

// ---- QUESTION ----
// How do retries, timeouts and cleanup fit together around one flaky remote
// call?

// ---- EXPLANATION ----
// A realistic client stacks three ideas. A timeout stops any single attempt from
// hanging, a retry loop gives the call a few more chances, and a finally block
// releases whatever that attempt reserved.
// Order matters: the timeout wraps one attempt, the retry loop wraps the
// timeout, and the finally sits inside the loop so cleanup runs per attempt.
// The finally also runs on the successful attempt, just before the value is
// returned, so no attempt ever leaks its resources.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function withTimeout(workPromise, timeoutMs, label) {
  let timeoutId = null;
  const timeoutPromise = new Promise((resolve, reject) => {
    timeoutId = setTimeout(() => reject(new Error(label + " timed out")), timeoutMs);
  });
  return Promise.race([workPromise, timeoutPromise]).finally(() =>
    clearTimeout(timeoutId)
  );
}

function makeFlakyService() {
  let callCount = 0;
  return function callService() {
    callCount += 1;
    if (callCount === 1) {
      return delay(30).then(() => "answer that arrives far too late");
    }
    if (callCount === 2) {
      return delay(5).then(() => {
        throw new Error("service returned HTTP 500");
      });
    }
    return delay(5).then(() => "payload from call " + callCount);
  };
}

async function callWithRetryAndTimeout(operation, maxAttempts, timeoutMs) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    console.log("attempt", attempt, "opening a connection");
    try {
      const value = await withTimeout(operation(), timeoutMs, "attempt " + attempt);
      console.log("attempt", attempt, "succeeded");
      return value;
    } catch (error) {
      console.log("attempt", attempt, "failed:", error.message);
      if (attempt === maxAttempts) {
        throw new Error("all " + maxAttempts + " attempts failed: " + error.message);
      }
    } finally {
      console.log("attempt", attempt, "closed its connection");
    }
  }
}

async function main() {
  try {
    const payload = await callWithRetryAndTimeout(makeFlakyService(), 3, 15);
    console.log("final payload:", payload);
  } catch (error) {
    console.log("caller saw:", error.message);
  }

  await delay(30);
  console.log("late work from attempt 1 was ignored, nothing left unhandled");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Wrap each attempt in a timeout, wrap the timeout in a retry loop, and put the
// cleanup in a finally inside the loop so every attempt tidies up after itself.
