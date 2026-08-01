/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you make a retry wrapper reusable for different situations - custom
// attempt limits, a label for logging, and the full list of every failure it
// hit along the way?

// ---- EXPLANATION ----
// A reusable retry helper takes its configuration as options (max attempts,
// a label) instead of hardcoding them, and it collects every error it saw
// rather than only remembering the last one - useful when the earlier
// failures had different causes worth reporting.
// This turns "it failed 3 times" into "it failed with a timeout, then a
// timeout, then a bad response" - much easier to diagnose.
// The trap: collecting errors is only useful if you actually surface them in
// the final thrown error - discarding the list after collecting it is no
// better than not collecting it at all.

// ---- CODE ----
function retryWithReport(fn, { maxAttempts, label }) {
  const attemptErrors = [];
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const value = fn();
      console.log(`[${label}] succeeded on attempt ${attempt}`);
      return value;
    } catch (error) {
      attemptErrors.push(error.message);
      console.log(`[${label}] attempt ${attempt} failed: ${error.message}`);
    }
  }
  const summary = attemptErrors.join(" | ");
  throw new Error(`[${label}] all ${maxAttempts} attempts failed: ${summary}`);
}

function makeFlakyOperation(messages) {
  let callIndex = 0;
  return function flakyOperation() {
    const message = messages[callIndex];
    callIndex += 1;
    if (message === null) {
      return "ok";
    }
    throw new Error(message);
  };
}

const uploadAttempt = makeFlakyOperation(["timeout", null]);
console.log("result:", retryWithReport(uploadAttempt, { maxAttempts: 3, label: "upload" }));

const paymentAttempt = makeFlakyOperation(["timeout", "card declined", "timeout"]);
try {
  retryWithReport(paymentAttempt, { maxAttempts: 3, label: "payment" });
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// [upload] attempt 1 failed: timeout
// [upload] succeeded on attempt 2
// result: ok
// [payment] attempt 1 failed: timeout
// [payment] attempt 2 failed: card declined
// [payment] attempt 3 failed: timeout
// caught: [payment] all 3 attempts failed: timeout | card declined | timeout

// ---- ANSWER ----
// Take options (maxAttempts, label) instead of hardcoding them, and collect
// every attempt's error so the final failure message tells the whole story.
