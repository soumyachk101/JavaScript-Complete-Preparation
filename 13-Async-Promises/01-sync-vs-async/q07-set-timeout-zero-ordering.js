/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q07
   ============================================================= */

// ---- QUESTION ----
// Does setTimeout(callback, 0) run the callback immediately?

// ---- EXPLANATION ----
// No. A delay of 0 means "as soon as possible", not "now". The callback is
// handed to the timer API and its turn comes only after the current script
// finishes and the call stack empties. So a setTimeout(0) log always appears
// after every synchronous log, even one written far below it. The trap is
// reading 0 as "skip the queue".

// ---- CODE ----
console.log("sync 1");

setTimeout(function zeroDelayCallback() {
  console.log("timeout 0 callback");
}, 0);

console.log("sync 2");

for (let counter = 1; counter <= 3; counter += 1) {
  console.log("sync loop iteration " + counter);
}

console.log("sync 3 (last synchronous line)");

// ---- OUTPUT ----
// sync 1
// sync 2
// sync loop iteration 1
// sync loop iteration 2
// sync loop iteration 3
// sync 3 (last synchronous line)
// timeout 0 callback

// ---- ANSWER ----
// setTimeout(fn, 0) schedules fn for the earliest free moment after the current
// script ends - it never interrupts running synchronous code.
