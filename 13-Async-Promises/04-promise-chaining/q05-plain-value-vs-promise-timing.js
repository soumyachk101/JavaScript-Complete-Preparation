/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q05
   ============================================================= */

// ---- QUESTION ----
// How does returning a plain value differ from returning a promise when two
// chains run side by side?

// ---- EXPLANATION ----
// A plain return keeps the chain in the microtask queue, so the next link
// runs almost immediately, in the very next tick.
// Returning a promise makes the chain wait for that promise to settle, so
// slower work lets other pending chains move ahead in the meantime.
// The trap is assuming a chain is "atomic" - between two links of a slow
// chain, other queued work absolutely can run.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

Promise.resolve()
  .then(() => {
    console.log("plain chain: step 1");
    return "plain value";
  })
  .then((receivedValue) => {
    console.log("plain chain: step 2 with", receivedValue);
  })
  .catch((caughtError) => console.log("unexpected error:", caughtError.message));

Promise.resolve()
  .then(() => {
    console.log("promise chain: step 1");
    return delay(30).then(() => "delayed value");
  })
  .then((receivedValue) => {
    console.log("promise chain: step 2 with", receivedValue);
  })
  .catch((caughtError) => console.log("unexpected error:", caughtError.message));

console.log("synchronous code is still the very first thing to finish");

// ---- OUTPUT ----
// synchronous code is still the very first thing to finish
// plain chain: step 1
// promise chain: step 1
// plain chain: step 2 with plain value
// promise chain: step 2 with delayed value

// ---- ANSWER ----
// Plain values continue the chain on the next microtask, while a returned
// promise suspends the chain and lets other pending work run in between.
