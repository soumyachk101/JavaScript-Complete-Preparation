/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q02
   ============================================================= */

// ---- QUESTION ----
// Does Promise.all return results in the order the promises finished, or in the
// order they were passed in?

// ---- EXPLANATION ----
// Promise.all always returns results in the order of the input array, no matter
// which promise settles first.
// Below, the fastest task is the last element of the input array, yet it stays
// last in the results array.
// The trap is assuming the results array is "completion ordered" and then
// reading results[0] expecting the winner - results[0] is simply the first
// input's value.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("finished:", valueToResolve);
      resolve(valueToResolve);
    }, milliseconds);
  });
}

async function main() {
  const orderedResults = await Promise.all([
    delay(90, "slow-task"),
    delay(60, "medium-task"),
    delay(30, "fast-task"),
  ]);

  console.log("completion order was: fast, medium, slow");
  console.log("results array:", orderedResults);
  console.log("results[0] is the first INPUT:", orderedResults[0]);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// The results array follows the input order, never the completion order.
