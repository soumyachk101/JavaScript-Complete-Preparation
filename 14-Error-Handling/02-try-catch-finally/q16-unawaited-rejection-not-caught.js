/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q16
   ============================================================= */

// ---- QUESTION ----
// Does try/catch catch a rejected promise if you forget the await?

// ---- EXPLANATION ----
// Calling an async function without await just hands you a promise. The call
// itself succeeds, so the try block completes and catch never runs.
// The rejection surfaces later, on its own, with no connection to that catch.
// Two fixes: await the call inside the try block, or attach .catch() to the
// promise. The trap is a missing await turning a real failure into silence.

// ---- CODE ----
function fetchQuota() {
  return Promise.reject(new Error("quota service unavailable"));
}

async function main() {
  let syncCatchRan = false;
  let pendingQuota;

  try {
    pendingQuota = fetchQuota();
    console.log("try block finished without noticing anything wrong");
  } catch (error) {
    syncCatchRan = true;
  }
  console.log("did the catch run?", syncCatchRan);

  await pendingQuota.catch((error) => {
    console.log("fix 1, attach .catch():", error.message);
  });

  try {
    await fetchQuota();
  } catch (error) {
    console.log("fix 2, await inside try:", error.message);
  }
}

main();

// ---- OUTPUT ----
// try block finished without noticing anything wrong
// did the catch run? false
// fix 1, attach .catch(): quota service unavailable
// fix 2, await inside try: quota service unavailable

// ---- ANSWER ----
// Without await the try block only sees a promise being created, so you must
// await inside try or attach .catch() to the promise.
