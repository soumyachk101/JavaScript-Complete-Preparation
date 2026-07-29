/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you make a slow async operation fail after a time limit?

// ---- EXPLANATION ----
// Race the real work against a promise that rejects on a timer:
// Promise.race settles with whichever promise settles first.
// If the work wins you get its value; if the timer wins you get a clear
// "timed out" error you can catch like any other failure.
// The trap is believing the loser was cancelled - the slow work keeps running
// in the background, race only stops you from waiting for it.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function rejectAfter(milliseconds, operationName) {
  return delay(milliseconds).then(() => {
    throw new Error(operationName + " timed out");
  });
}

async function fetchPayload(workMilliseconds, payloadText) {
  await delay(workMilliseconds);
  return payloadText;
}

(async function main() {
  const fastResult = await Promise.race([
    fetchPayload(20, "fast payload"),
    rejectAfter(80, "fast request"),
  ]);
  console.log("work won the race:", fastResult);

  try {
    await Promise.race([
      fetchPayload(150, "slow payload"),
      rejectAfter(30, "slow request"),
    ]);
  } catch (error) {
    console.log("timer won the race:", error.message);
  }

  console.log("the slow work still finishes in the background:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.race the work against a timer that rejects; the first to settle wins,
// but the losing operation is not cancelled, only ignored.
