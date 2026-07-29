/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q20
   ============================================================= */

// ---- QUESTION ----
// Why must a timeout race clear its timer, and where do you do it?

// ---- EXPLANATION ----
// A pending setTimeout keeps the Node process alive, so a timeout helper that
// never calls clearTimeout delays program exit by the full timeout window.
// Clearing it in a .finally() on the race covers both outcomes: the work
// winning and the timer winning.
// The trap is clearing only in the success path, which leaves a stray timer
// every time the operation fails for some other reason.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

let clearedTimerCount = 0;

function withTimeout(watchedPromise, milliseconds, operationName) {
  let timeoutId = null;
  const timeoutPromise = new Promise((resolve, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(operationName + " timed out"));
    }, milliseconds);
  });
  return Promise.race([watchedPromise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
    clearedTimerCount = clearedTimerCount + 1;
  });
}

async function fetchPayload(workMilliseconds, payloadText) {
  await delay(workMilliseconds);
  return payloadText;
}

(async function main() {
  const fastResult = await withTimeout(fetchPayload(20, "fast payload"), 200, "fast request");
  console.log("work finished before the limit:", fastResult);
  console.log("timer cleared so exit is not delayed:", clearedTimerCount === 1);

  try {
    await withTimeout(fetchPayload(150, "slow payload"), 30, "slow request");
  } catch (error) {
    console.log("timeout error:", error.message);
  }
  console.log("timers cleared on both paths:", clearedTimerCount === 2);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// A live timer keeps the process running, so clear it in .finally() on the race
// where both the success and the timeout path go through.
