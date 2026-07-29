/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q13
   ============================================================= */

// ---- QUESTION ----
// How does queueMicrotask compare with setTimeout(fn, 0)?

// ---- EXPLANATION ----
// queueMicrotask puts a function straight on the microtask queue, the same
// queue promise callbacks use, so it runs right after the current script and
// before any timer. setTimeout(fn, 0) puts the function on the macrotask queue,
// which is only visited after all microtasks are gone. Use queueMicrotask to
// run "immediately after now"; the trap is treating the two as interchangeable.

// ---- CODE ----
const runOrder = [];

setTimeout(function timeoutTask() {
  runOrder.push("setTimeout 0");
  console.log("setTimeout 0 ran");
  console.log("final order:", runOrder.join(" -> "));
}, 0);

queueMicrotask(function microtaskOne() {
  runOrder.push("queueMicrotask A");
  console.log("queueMicrotask A ran");
});

Promise.resolve().then(function promiseMicrotask() {
  runOrder.push("promise then");
  console.log("promise then ran");
});

queueMicrotask(function microtaskTwo() {
  runOrder.push("queueMicrotask B");
  console.log("queueMicrotask B ran");
});

runOrder.push("synchronous");
console.log("synchronous line ran");

// ---- OUTPUT ----
// synchronous line ran
// queueMicrotask A ran
// promise then ran
// queueMicrotask B ran
// setTimeout 0 ran
// final order: synchronous -> queueMicrotask A -> promise then -> queueMicrotask B -> setTimeout 0

// ---- ANSWER ----
// queueMicrotask shares the microtask queue with promises and runs before any
// setTimeout callback, which always waits in the slower macrotask queue.
