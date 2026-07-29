/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you retry a flaky async operation with an increasing wait between
// attempts?

// ---- EXPLANATION ----
// Loop over the attempts, try the operation, and on failure wait before the
// next try. Doubling the wait each round is exponential backoff, which stops
// a struggling service from being hammered by immediate retries.
// Return as soon as an attempt succeeds so no extra work is done.
// The trap is retrying operations that are not safe to repeat, or retrying
// permanent errors such as invalid input, which can never succeed.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

let attemptCounter = 0;

async function flakyUpload() {
  attemptCounter = attemptCounter + 1;
  await delay(5);
  if (attemptCounter < 3) {
    throw new Error("upload attempt " + attemptCounter + " refused");
  }
  return "upload stored";
}

async function retryWithBackoff(operation, maxAttempts, firstWaitMilliseconds) {
  let waitMilliseconds = firstWaitMilliseconds;
  for (let attemptNumber = 1; attemptNumber <= maxAttempts; attemptNumber = attemptNumber + 1) {
    try {
      return await operation();
    } catch (error) {
      console.log("attempt " + attemptNumber + " failed:", error.message);
      if (attemptNumber === maxAttempts) {
        throw error;
      }
      await delay(waitMilliseconds);
      waitMilliseconds = waitMilliseconds * 2;
    }
  }
}

(async function main() {
  const uploadResult = await retryWithBackoff(flakyUpload, 4, 20);
  console.log("final result:", uploadResult);
  console.log("attempt 3 succeeded:", attemptCounter === 3);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Wrap the call in a loop that catches, waits a doubling delay and tries again,
// returning immediately on the first success.
