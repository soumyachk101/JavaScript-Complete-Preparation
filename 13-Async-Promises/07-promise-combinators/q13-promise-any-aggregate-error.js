/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q13
   ============================================================= */

// ---- QUESTION ----
// What error does Promise.any produce when every promise rejects, and how do you
// read it?

// ---- EXPLANATION ----
// When all inputs reject, Promise.any rejects with an AggregateError whose
// .name is "AggregateError" and whose .errors property is an array holding every
// individual rejection reason, in input order.
// You normally map that array to messages so the log stays short and stable.
// Trap: reading error.message on an AggregateError gives a generic engine string
// like "All promises were rejected" - the useful detail lives in error.errors.

// ---- CODE ----
function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  try {
    const value = await Promise.any([
      failAfter(20, "region-eu unreachable"),
      failAfter(50, "region-us returned 503"),
      failAfter(80, "region-ap auth rejected"),
    ]);
    console.log("never reached:", value);
  } catch (caughtError) {
    console.log("error name:", caughtError.name);
    console.log("is AggregateError:", caughtError instanceof AggregateError);
    console.log("errors is an array:", Array.isArray(caughtError.errors));
    console.log("error count:", caughtError.errors.length);
    console.log(
      "mapped messages:",
      caughtError.errors.map((individualError) => individualError.message)
    );
  }
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// It rejects with an AggregateError; the individual reasons live in the
// error.errors array, which you map to messages for logging.
