/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q04
   ============================================================= */

// ---- QUESTION ----
// What does Promise.all do when one of the promises rejects?

// ---- EXPLANATION ----
// Promise.all fails fast: the moment any input promise rejects, the combined
// promise rejects with that same reason.
// It does not wait for the remaining promises, and it does not give you the
// values of the ones that already succeeded.
// Below the failing task is the quickest, so the whole thing rejects long before
// the slow task would have finished.
// Trap: an all-or-nothing result means one flaky item throws away good data from
// every other item.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  try {
    const results = await Promise.all([
      delay(150, "slow-but-fine"),
      failAfter(30, "database connection refused"),
      delay(90, "medium-and-fine"),
    ]);
    console.log("this line never runs:", results);
  } catch (caughtError) {
    console.log("Promise.all rejected");
    console.log("reason message:", caughtError.message);
    console.log("no partial results are available");
  }
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// The first rejection immediately rejects the whole Promise.all with that
// reason, discarding every successful value.
