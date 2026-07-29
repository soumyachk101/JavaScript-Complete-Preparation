/* =============================================================
   13-Async-Promises / 03-promise-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// When does the executor function passed to `new Promise` actually run?

// ---- EXPLANATION ----
// The executor runs immediately and synchronously, right inside the `new Promise`
// call, before that line even finishes. Nothing about it is deferred.
// Only the .then callbacks are asynchronous.
// The trap is assuming the whole promise body is "async" and therefore lazy - it
// is not lazy at all, so heavy synchronous work inside an executor still blocks.

// ---- CODE ----
console.log("step 1 - before creating the promise");

const greetingPromise = new Promise(function (resolve) {
  console.log("step 2 - executor body is running now");
  resolve("hello from the promise");
});

console.log("step 3 - after creating the promise");

greetingPromise.then(function (greetingText) {
  console.log("step 5 - then callback:", greetingText);
});

console.log("step 4 - end of synchronous code");

// ---- OUTPUT ----
// step 1 - before creating the promise
// step 2 - executor body is running now
// step 3 - after creating the promise
// step 4 - end of synchronous code
// step 5 - then callback: hello from the promise

// ---- ANSWER ----
// The executor runs synchronously the moment you call `new Promise`; only the
// .then callbacks are scheduled to run later.
