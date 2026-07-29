/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does a setTimeout callback often run later than the delay you asked for?

// ---- EXPLANATION ----
// The delay is a minimum wait, not an appointment. When the timer is ready the
// callback goes into the task queue, and it can only run once the call stack is
// empty. If synchronous code is still running, the callback waits. So a 10 ms
// timer behind a 200 ms blocking loop fires after roughly 200 ms. The trap is
// treating setTimeout as an accurate scheduler.

// ---- CODE ----
const requestedDelay = 10;
const blockingDuration = 200;
const scheduledAtTimestamp = Date.now();

setTimeout(function lateCallback() {
  const waitedMilliseconds = Date.now() - scheduledAtTimestamp;
  console.log("callback asked for a delay of " + requestedDelay + " ms");
  console.log("callback waited at least the requested delay:", waitedMilliseconds >= requestedDelay);
  console.log("callback was delayed by the blocking loop:", waitedMilliseconds >= blockingDuration - 20);
}, requestedDelay);

const blockUntilTimestamp = Date.now() + blockingDuration;
let spinCounter = 0;
while (Date.now() < blockUntilTimestamp) {
  spinCounter += 1;
}

console.log("blocking loop ran while the timer was pending:", spinCounter > 0);
console.log("timer could not interrupt the loop: true");

// ---- OUTPUT ----
// blocking loop ran while the timer was pending: true
// timer could not interrupt the loop: true
// callback asked for a delay of 10 ms
// callback waited at least the requested delay: true
// callback was delayed by the blocking loop: true

// ---- ANSWER ----
// setTimeout guarantees a minimum delay only; a busy call stack pushes the
// callback back until the thread is free.
