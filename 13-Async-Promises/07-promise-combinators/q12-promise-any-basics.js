/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q12
   ============================================================= */

// ---- QUESTION ----
// What does Promise.any resolve with, and how does it treat rejections along the
// way?

// ---- EXPLANATION ----
// Promise.any resolves with the value of the first promise that FULFILLS, and
// simply ignores any rejections that happen before that.
// It only rejects if every single input promise rejects.
// This makes it the right tool for redundant sources where you want the first
// usable answer.
// Trap: it is not "the fastest promise" - a fast rejection is skipped, so the
// winner can be a slower promise.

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
  const firstSuccess = await Promise.any([
    failAfter(20, "cache-node-1 offline"),
    delay(70, "value-from-cache-node-2"),
    delay(140, "value-from-origin-server"),
  ]);

  console.log("Promise.any resolved with:", firstSuccess);
  console.log("the 20ms rejection was ignored");
  console.log("the 140ms success arrived too late to matter");
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.any resolves with the first fulfilment and ignores earlier rejections,
// rejecting only when every input fails.
