/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q01
   ============================================================= */

// ---- QUESTION ----
// What does Promise.all do with an array of promises, and what is the shape of
// the value it resolves with?

// ---- EXPLANATION ----
// Promise.all takes an iterable of promises and returns a single promise.
// That promise resolves once every input promise has fulfilled, and its value
// is an array of the individual resolved values.
// The promises all start immediately, so total time is roughly the slowest one,
// not the sum of all of them.
// Common trap: people expect Promise.all to return the promises themselves; it
// returns their resolved values.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

async function main() {
  const userPromise = delay(60, "user-record");
  const settingsPromise = delay(30, "settings-record");
  const themePromise = delay(90, "theme-record");

  console.log("all three requests started");

  const combinedResults = await Promise.all([
    userPromise,
    settingsPromise,
    themePromise,
  ]);

  console.log("resolved value is an array:", Array.isArray(combinedResults));
  console.log("length:", combinedResults.length);
  console.log("contents:", combinedResults);
  console.log("first item:", combinedResults[0]);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.all waits for every promise to fulfill and resolves with an array of
// their values, taking about as long as the slowest promise.
