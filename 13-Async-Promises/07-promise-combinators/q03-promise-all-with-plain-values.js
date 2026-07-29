/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if the array given to Promise.all contains plain non-promise
// values mixed in with real promises?

// ---- EXPLANATION ----
// Every element is passed through Promise.resolve internally, so plain values
// are wrapped into already-fulfilled promises.
// This means Promise.all happily accepts a mix of numbers, strings, objects and
// promises, and the result array keeps them in the same positions.
// An empty array is a special case: Promise.all([]) fulfills immediately with an
// empty array, it does not hang.
// Trap: a thenable object (an object with a .then method) is also treated as a
// promise, not as plain data.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

async function main() {
  const mixedResults = await Promise.all([
    delay(40, "from-promise"),
    "plain-string",
    42,
    { id: 7, name: "plain-object" },
  ]);

  console.log("mixed results:", mixedResults);

  const emptyResults = await Promise.all([]);
  console.log("empty input resolves to:", emptyResults);

  const customThenable = {
    then(resolve) {
      resolve("value-from-thenable");
    },
  };
  const thenableResults = await Promise.all([customThenable, "not-a-thenable"]);
  console.log("thenable results:", thenableResults);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Non-promise values are wrapped with Promise.resolve and returned in place, and
// Promise.all([]) fulfills right away with an empty array.
