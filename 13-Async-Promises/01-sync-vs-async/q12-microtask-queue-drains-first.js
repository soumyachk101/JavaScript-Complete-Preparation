/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q12
   ============================================================= */

// ---- QUESTION ----
// If many promise callbacks and one timer are pending, how many microtasks run
// before the timer?

// ---- EXPLANATION ----
// All of them. The event loop empties the microtask queue completely between
// macrotasks, so every pending promise callback runs before the first timer
// callback gets a turn. This is why a long chain of promises can delay timers
// and rendering. The trap is expecting the queues to alternate one for one.

// ---- CODE ----
const completedMicrotasks = [];

setTimeout(function timerCallback() {
  console.log("timer callback runs last");
  console.log("microtasks completed before the timer:", completedMicrotasks.length);
  console.log("microtask order:", completedMicrotasks.join(" -> "));
}, 0);

for (let promiseIndex = 1; promiseIndex <= 4; promiseIndex += 1) {
  Promise.resolve(promiseIndex).then(function recordMicrotask(resolvedIndex) {
    completedMicrotasks.push("promise " + resolvedIndex);
    console.log("microtask promise " + resolvedIndex + " done");
  });
}

console.log("synchronous script finished");

// ---- OUTPUT ----
// synchronous script finished
// microtask promise 1 done
// microtask promise 2 done
// microtask promise 3 done
// microtask promise 4 done
// timer callback runs last
// microtasks completed before the timer: 4
// microtask order: promise 1 -> promise 2 -> promise 3 -> promise 4

// ---- ANSWER ----
// Every pending microtask runs before the next macrotask, so all four promise
// callbacks complete before the timer callback starts.
