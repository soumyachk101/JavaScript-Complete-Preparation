/* =============================================================
   13-Async-Promises / 02-callbacks / Q07
   ============================================================= */

// ---- QUESTION ----
// Does `setTimeout(callback, 0)` run the callback immediately?

// ---- EXPLANATION ----
// No. A zero delay only means "as soon as possible after the current
// synchronous work finishes". The callback is queued, and the whole call stack
// must empty before the event loop can run it.
// Even a busy loop that lasts far longer than the delay cannot be interrupted.
// The trap: treating 0 as "now" and expecting a value the callback sets to be
// available on the very next line.

// ---- CODE ----
let counterUpdatedByCallback = 0;

setTimeout(function zeroDelayCallback() {
  counterUpdatedByCallback = 1;
  console.log("zero delay callback finally ran");
  console.log("counter inside callback ->", counterUpdatedByCallback);
}, 0);

console.log("counter right after setTimeout ->", counterUpdatedByCallback);

// Block the thread on purpose for a short, bounded amount of work.
let busyAccumulator = 0;
for (let workCounter = 0; workCounter < 3000000; workCounter++) {
  busyAccumulator += 1;
}
console.log("blocking work finished, iterations ->", busyAccumulator);
console.log("counter after blocking work ->", counterUpdatedByCallback);
console.log("callback already ran? ->", counterUpdatedByCallback === 1);

// ---- OUTPUT ----
// counter right after setTimeout -> 0
// blocking work finished, iterations -> 3000000
// counter after blocking work -> 0
// callback already ran? -> false
// zero delay callback finally ran
// counter inside callback -> 1

// ---- ANSWER ----
// setTimeout(callback, 0) still defers the callback until the call stack is
// empty, so it never runs before the current synchronous code finishes.
