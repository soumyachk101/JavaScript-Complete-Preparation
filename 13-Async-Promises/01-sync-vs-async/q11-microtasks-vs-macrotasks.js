/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q11
   ============================================================= */

// ---- QUESTION ----
// A resolved promise callback and a setTimeout(0) callback are both pending -
// which one runs first?

// ---- EXPLANATION ----
// There are two queues. Promise callbacks go to the microtask queue; timer
// callbacks go to the macrotask (task) queue. After the current script ends,
// the event loop drains the entire microtask queue before touching a single
// macrotask. So the promise callback always wins, even against a 0 ms timer.
// The trap is thinking "0 ms" makes the timer the fastest option.

// ---- CODE ----
console.log("sync start");

setTimeout(function macrotaskCallback() {
  console.log("macrotask -> setTimeout 0");
}, 0);

Promise.resolve("ready").then(function microtaskCallback(resolvedValue) {
  console.log("microtask -> promise then, value:", resolvedValue);
});

console.log("sync end");

// ---- OUTPUT ----
// sync start
// sync end
// microtask -> promise then, value: ready
// macrotask -> setTimeout 0

// ---- ANSWER ----
// The promise callback runs first: microtasks are drained completely before the
// event loop picks up any macrotask such as a timer.
