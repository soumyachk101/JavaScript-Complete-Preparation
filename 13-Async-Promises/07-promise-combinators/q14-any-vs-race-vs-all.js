/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q14
   ============================================================= */

// ---- QUESTION ----
// On the exact same set of promises, how do Promise.all, Promise.race and
// Promise.any behave differently?

// ---- EXPLANATION ----
// All three take the same input but answer different questions.
// Promise.all asks "did everything succeed?", so one rejection rejects it.
// Promise.race asks "what settled first?", so the fastest settlement wins, even
// a rejection.
// Promise.any asks "what succeeded first?", so it skips rejections entirely.
// Trap: picking race when you meant any, which turns a transient error on one
// source into a total failure.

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
  return [
    failAfter(25, "source-a exploded"),
    delay(75, "source-b value"),
    delay(130, "source-c value"),
  ];
}

async function main() {
  await Promise.all(buildSources())
    .then((results) => console.log("all  -> resolved:", results))
    .catch((caughtError) => console.log("all  -> rejected:", caughtError.message));

  await Promise.race(buildSources())
    .then((value) => console.log("race -> resolved:", value))
    .catch((caughtError) => console.log("race -> rejected:", caughtError.message));

  await Promise.any(buildSources())
    .then((value) => console.log("any  -> resolved:", value))
    .catch((caughtError) => console.log("any  -> rejected:", caughtError.name));
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// all needs every promise to succeed, race takes the first settlement of any
// kind, and any takes the first success while ignoring rejections.
