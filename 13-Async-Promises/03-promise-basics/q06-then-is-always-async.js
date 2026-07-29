/* =============================================================
   13-Async-Promises / 03-promise-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// If a promise is already resolved, does its .then callback run immediately?

// ---- EXPLANATION ----
// No. Even for an already-settled promise, the .then callback is queued as a
// microtask and runs only after the current synchronous script finishes.
// This guarantees consistent ordering: .then is never called "sometimes sync,
// sometimes async".
// The trap is reading a variable set inside .then on the very next line - it will
// still hold its old value because the callback has not run yet.

// ---- CODE ----
const finishedPromise = new Promise(function (resolve) {
  resolve("value was ready from the start");
});

let collectedValue = "not filled yet";

finishedPromise.then(function (resolvedText) {
  collectedValue = resolvedText;
  console.log("inside then         :", collectedValue);
});

console.log("right after .then   :", collectedValue);
console.log("still synchronous here");

setTimeout(function () {
  console.log("after microtasks    :", collectedValue);
}, 0);

// ---- OUTPUT ----
// right after .then   : not filled yet
// still synchronous here
// inside then         : value was ready from the start
// after microtasks    : value was ready from the start

// ---- ANSWER ----
// No - .then callbacks always run asynchronously as microtasks, after the current
// synchronous code completes, even when the promise is already settled.
