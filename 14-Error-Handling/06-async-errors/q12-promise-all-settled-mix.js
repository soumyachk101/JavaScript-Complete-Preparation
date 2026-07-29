/* =============================================================
   14-Error-Handling / 06-async-errors / Q12
   ============================================================= */

// ---- QUESTION ----
// How does Promise.all behave when the list already contains settled promises
// and plain values?

// ---- EXPLANATION ----
// Promise.all accepts any iterable of values. Non-promise entries are wrapped
// with Promise.resolve, so they count as immediately fulfilled.
// If one entry is an already rejected promise, Promise.all rejects on the very
// next microtask - there is nothing to wait for.
// The order of the results array always matches the input order, never the
// order in which the promises happened to settle.

// ---- CODE ----
async function main() {
  const alreadyResolved = Promise.resolve("cached value");
  const plainValue = "not a promise at all";
  const alreadyRejected = Promise.reject(new Error("cache entry is corrupted"));

  try {
    const results = await Promise.all([alreadyResolved, plainValue, alreadyRejected]);
    console.log("never reached:", results.join(", "));
  } catch (error) {
    console.log("rejected without waiting:", error.message);
  }

  const mixedResults = await Promise.all([
    Promise.resolve("first"),
    "second",
    Promise.resolve("third"),
  ]);
  console.log("plain values are wrapped:", mixedResults.join(", "));
  console.log("result count:", mixedResults.length);
  console.log("order follows the input, not the settle order");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Promise.all wraps plain values, rejects at once if any entry is already
// rejected, and always returns results in input order.
