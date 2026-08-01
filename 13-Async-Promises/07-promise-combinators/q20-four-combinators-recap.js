/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q20
   ============================================================= */

// ---- QUESTION ----
// Given the exact same three sources - one fast success, one fast failure, one
// slow success - what does each of the four Promise combinators produce?

// ---- EXPLANATION ----
// Promise.all needs every source to succeed, so the fast failure rejects it
// immediately and the slow success is thrown away.
// Promise.allSettled waits for all three no matter what and reports every
// outcome, success or failure.
// Promise.race settles as soon as anything settles first, success or failure,
// so here the fast failure wins.
// Promise.any settles with the first success and ignores failures entirely,
// so here it fulfils with the fast success and never even looks at the slow
// one or the failure.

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

function buildSources() {
  return [delay(20, "fast success"), failAfter(10, "fast failure"), delay(50, "slow success")];
}

async function main() {
  await Promise.all(buildSources())
    .then((values) => console.log("all        -> fulfilled:", values))
    .catch((caughtError) => console.log("all        -> rejected :", caughtError.message));

  const settledEntries = await Promise.allSettled(buildSources());
  const settledSummary = settledEntries.map((entry) => (entry.status === "fulfilled" ? entry.value : "ERROR: " + entry.reason.message));
  console.log("allSettled -> fulfilled:", settledSummary);

  await Promise.race(buildSources())
    .then((value) => console.log("race       -> fulfilled:", value))
    .catch((caughtError) => console.log("race       -> rejected :", caughtError.message));

  await Promise.any(buildSources())
    .then((value) => console.log("any        -> fulfilled:", value))
    .catch((caughtError) => console.log("any        -> rejected :", caughtError.name));
}

main();

// ---- OUTPUT ----
// all        -> rejected : fast failure
// allSettled -> fulfilled: [ 'fast success', 'ERROR: fast failure', 'slow success' ]
// race       -> rejected : fast failure
// any        -> fulfilled: fast success

// ---- ANSWER ----
// all needs everyone to win, allSettled reports everyone regardless, race
// takes whoever settles first of any kind, and any takes the first winner.
