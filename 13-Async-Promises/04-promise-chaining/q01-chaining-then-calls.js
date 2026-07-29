/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you chain several .then calls on one promise, and when do those
// callbacks run compared with the synchronous code around them?

// ---- EXPLANATION ----
// Every .then returns a brand new promise, so calls can be stacked one after
// another and the resulting chain runs strictly top to bottom.
// The callbacks are queued as microtasks, so all synchronous code in the file
// finishes first and only after that does the chain start.
// The common trap is expecting "then 1" to print before the last console.log
// of the file - chaining only schedules work, it never blocks.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

console.log("synchronous line before the chain");

Promise.resolve("step-1 result")
  .then((previousResult) => {
    console.log("then 1 received:", previousResult);
    return "step-2 result";
  })
  .then((previousResult) => {
    console.log("then 2 received:", previousResult);
    return delay(10).then(() => "step-3 result");
  })
  .then((previousResult) => {
    console.log("then 3 received:", previousResult);
    console.log("chain finished");
  })
  .catch((caughtError) => {
    console.log("unexpected error:", caughtError.message);
  });

console.log("synchronous line after the chain");

// ---- OUTPUT ----
// synchronous line before the chain
// synchronous line after the chain
// then 1 received: step-1 result
// then 2 received: step-2 result
// then 3 received: step-3 result
// chain finished

// ---- ANSWER ----
// Each .then returns a new promise, so they can be chained and run in order;
// the whole chain starts only after the synchronous code has finished.
