/* =============================================================
   14-Error-Handling / 06-async-errors / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you build a timeout around any promise using Promise.race?

// ---- EXPLANATION ----
// Race the real work against a promise that rejects on a timer. Whichever
// settles first decides the outcome, so a slow call fails with your own
// timeout error instead of hanging forever.
// Always clear the timer in a .finally, otherwise a pending timeout keeps the
// Node process alive after the work has already finished.
// Remember that a timeout does not cancel the work - it only stops waiting.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function withTimeout(workPromise, timeoutMs, label) {
  let timeoutId = null;
  const timeoutPromise = new Promise((resolve, reject) => {
    timeoutId = setTimeout(
      () => reject(new Error(label + " timed out")),
      timeoutMs
    );
  });
  return Promise.race([workPromise, timeoutPromise]).finally(() =>
    clearTimeout(timeoutId)
  );
}

function fetchQuote(label, milliseconds) {
  return delay(milliseconds).then(() => label + " payload");
}

async function main() {
  const fastResult = await withTimeout(fetchQuote("fast call", 5), 25, "fast call");
  console.log("fast call finished in time:", fastResult);

  let slowWorkFinished = false;
  const slowWork = fetchQuote("slow call", 25).then((value) => {
    slowWorkFinished = true;
    return value;
  });

  try {
    await withTimeout(slowWork, 10, "slow call");
  } catch (error) {
    console.log("timeout rejection:", error.message);
    console.log("had the slow work finished?", slowWorkFinished);
  }

  await delay(30);
  console.log("the slow work still completed afterwards?", slowWorkFinished);
  console.log("a timeout stops the waiting, not the work");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Race the work against a rejecting timer and clear that timer in .finally; the
// timeout ends your wait but the underlying work keeps going.
