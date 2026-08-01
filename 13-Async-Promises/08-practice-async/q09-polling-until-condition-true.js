/* =============================================================
   13-Async-Promises / 08-practice-async / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you wait for a condition that only becomes true later, by checking it
// repeatedly instead of just once?

// ---- EXPLANATION ----
// Polling wraps setInterval in a Promise: on every tick it checks the
// condition, and as soon as it is true it clears the interval and resolves.
// A maximum attempt count prevents polling forever if the condition never
// becomes true, rejecting instead so the caller does not hang. The interval
// must always be cleared, on both the success and the give-up path, or the
// timer keeps the process alive.

// ---- CODE ----
function pollUntil(conditionFn, intervalMs, maxAttempts) {
  return new Promise((resolve, reject) => {
    let attempt = 0;
    const timerId = setInterval(() => {
      attempt += 1;
      const conditionIsTrue = conditionFn();
      console.log("poll attempt " + attempt + " -> condition true:", conditionIsTrue);
      if (conditionIsTrue) {
        clearInterval(timerId);
        resolve(attempt);
      } else if (attempt >= maxAttempts) {
        clearInterval(timerId);
        reject(new Error("condition never became true after " + maxAttempts + " attempts"));
      }
    }, intervalMs);
  });
}

async function main() {
  let checksSoFar = 0;
  const jobBecomesReadyOnCheck = 3;
  const isJobReady = () => {
    checksSoFar += 1;
    return checksSoFar >= jobBecomesReadyOnCheck;
  };

  const attemptsTaken = await pollUntil(isJobReady, 20, 10);
  console.log("condition became true after", attemptsTaken, "attempts");
}

main().catch((caughtError) => console.log("polling failed:", caughtError.message));

// ---- OUTPUT ----
// poll attempt 1 -> condition true: false
// poll attempt 2 -> condition true: false
// poll attempt 3 -> condition true: true
// condition became true after 3 attempts

// ---- ANSWER ----
// setInterval plus a resolve-when-true check turns "wait for a condition"
// into a Promise, as long as the interval is cleared on every exit path.
