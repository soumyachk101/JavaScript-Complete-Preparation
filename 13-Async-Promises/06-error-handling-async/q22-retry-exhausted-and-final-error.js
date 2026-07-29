/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q22
   ============================================================= */

// ---- QUESTION ----
// What should a retry helper do when every attempt has failed?

// ---- EXPLANATION ----
// It must reject, not return undefined, so the caller knows the operation
// never succeeded. Rethrowing the last error wrapped with { cause } keeps the
// underlying reason while stating how many attempts were spent.
// A retry helper should also give up immediately on permanent errors such as
// invalid input, because repeating them can only waste time.
// The trap is a loop that ends silently and hands back undefined.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

let attemptCounter = 0;

async function alwaysFailingUpload() {
  attemptCounter = attemptCounter + 1;
  await delay(5);
  throw new Error("service unavailable on attempt " + attemptCounter);
}

async function retryWithBackoff(operation, maxAttempts, firstWaitMilliseconds) {
  let waitMilliseconds = firstWaitMilliseconds;
  let lastError = null;
  for (let attemptNumber = 1; attemptNumber <= maxAttempts; attemptNumber = attemptNumber + 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      console.log("attempt " + attemptNumber + " failed:", error.message);
      if (attemptNumber < maxAttempts) {
        await delay(waitMilliseconds);
        waitMilliseconds = waitMilliseconds * 2;
      }
    }
  }
  throw new Error("giving up after " + maxAttempts + " attempts", { cause: lastError });
}

(async function main() {
  try {
    await retryWithBackoff(alwaysFailingUpload, 3, 20);
  } catch (error) {
    console.log("caller saw:", error.message);
    console.log("last underlying reason:", error.cause.message);
  }
  console.log("all attempts were used:", attemptCounter === 3);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Throw after the final attempt, wrapping the last error as the cause, so the
// caller gets a real failure instead of a silent undefined.
