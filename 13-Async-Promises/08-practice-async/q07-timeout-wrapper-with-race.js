/* =============================================================
   13-Async-Promises / 08-practice-async / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you make an async call fail with a clear error if it takes longer
// than an acceptable amount of time?

// ---- EXPLANATION ----
// Promise.race settles with whichever of its inputs settles first. Racing the
// real call against a promise that rejects after a fixed delay means a slow
// call gets pre-empted by the timeout instead of hanging forever. The timeout
// timer is cleared once the race is decided either way, so it never fires late
// and never keeps the process alive after the outcome is known.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function withTimeout(taskPromise, timeoutMs, timeoutMessage) {
  let timerId;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(timeoutMessage)), timeoutMs);
  });
  return Promise.race([taskPromise, timeoutPromise]).finally(() => clearTimeout(timerId));
}

async function main() {
  try {
    const fastResult = await withTimeout(delay(20, "fast payload"), 60, "request timed out");
    console.log("fast call ->", fastResult);
  } catch (caughtError) {
    console.log("fast call -> unexpected error:", caughtError.message);
  }

  try {
    const slowResult = await withTimeout(delay(100, "slow payload"), 30, "request timed out");
    console.log("slow call ->", slowResult);
  } catch (caughtError) {
    console.log("slow call -> caught:", caughtError.message);
  }
}

main();

// ---- OUTPUT ----
// fast call -> fast payload
// slow call -> caught: request timed out

// ---- ANSWER ----
// Promise.race against a rejecting timer turns "hangs forever" into "fails
// with a clear timeout error", as long as the timer is cleared afterwards.
