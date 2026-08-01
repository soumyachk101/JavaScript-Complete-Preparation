/* =============================================================
   13-Async-Promises / 08-practice-async / Q16
   ============================================================= */

// ---- QUESTION ----
// Given one setTimeout(fn, 0) and two Promise.resolve().then() calls, all
// registered in the same synchronous block, in what order do their callbacks
// actually run?

// ---- EXPLANATION ----
// All synchronous code finishes first, no matter where the callbacks were
// registered. After that, JavaScript fully drains the microtask queue -
// every Promise.resolve().then() callback in the order they were queued -
// before it touches the macrotask queue that setTimeout uses. So even
// setTimeout(fn, 0), with no delay at all, still runs after both `.then`
// callbacks, never before them.

// ---- CODE ----
console.log("sync: script start");

setTimeout(() => {
  console.log("macrotask: setTimeout(fn, 0) callback");
}, 0);

Promise.resolve().then(() => {
  console.log("microtask: first Promise.resolve().then()");
});

Promise.resolve().then(() => {
  console.log("microtask: second Promise.resolve().then()");
});

console.log("sync: script end");

// ---- OUTPUT ----
// sync: script start
// sync: script end
// microtask: first Promise.resolve().then()
// microtask: second Promise.resolve().then()
// macrotask: setTimeout(fn, 0) callback

// ---- ANSWER ----
// Sync code always runs first, then the whole microtask queue drains, and only
// after that does the macrotask queue - including a zero-delay setTimeout - run.
