/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you make an async operation fail with a clear error if it takes
// longer than a time limit you set, using nothing but a manual timer and
// Promise.race?

// ---- EXPLANATION ----
// `Promise.race` settles as soon as the FIRST of several promises settles, so
// racing the real operation against a timer promise that rejects after N
// milliseconds gives you a timeout: whichever finishes first wins.
// The timer promise is built with `setTimeout` wrapped in `new Promise`, and
// it throws a dedicated error so the caller can tell "it timed out" apart
// from "it failed for its own reason".
// The trap: the loser of the race keeps running in the background even after
// Promise.race settles - a real version would also need to cancel it, which
// this simple manual-timer version does not do.

// ---- CODE ----
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function withTimeout(promise, ms) {
  const timeoutPromise = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(`operation timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeoutPromise]);
}

async function main() {
  const fastResult = await withTimeout(delay(10, "fast data"), 100);
  console.log("fast operation:", fastResult);

  try {
    await withTimeout(delay(200, "slow data"), 30);
  } catch (error) {
    console.log("slow operation caught:", error.message);
  }
}

main().catch((error) => console.log("unexpected top-level failure:", error.message));

// ---- OUTPUT ----
// fast operation: fast data
// slow operation caught: operation timed out after 30ms

// ---- ANSWER ----
// Race the real operation against a timer promise that rejects after the
// limit - whichever settles first decides the outcome.
