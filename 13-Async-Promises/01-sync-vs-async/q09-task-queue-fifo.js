/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the task queue, and in what order does it release callbacks with the
// same delay?

// ---- EXPLANATION ----
// The task queue (also called the callback or macrotask queue) is the waiting
// line for callbacks that are ready to run. The event loop takes one task from
// the front whenever the call stack is empty. Callbacks with identical delays
// become ready together, so they run first-in, first-out, in registration
// order. The trap is assuming equal delays means an unpredictable order.

// ---- CODE ----
const executionOrder = [];

setTimeout(function firstQueued() {
  executionOrder.push("first");
  console.log("task queue -> first");
}, 0);

setTimeout(function secondQueued() {
  executionOrder.push("second");
  console.log("task queue -> second");
}, 0);

setTimeout(function thirdQueued() {
  executionOrder.push("third");
  console.log("task queue -> third");
  console.log("queue order was FIFO:", executionOrder.join(",") === "first,second,third");
}, 0);

console.log("three tasks queued with the same delay of 0");

// ---- OUTPUT ----
// three tasks queued with the same delay of 0
// task queue -> first
// task queue -> second
// task queue -> third
// queue order was FIFO: true

// ---- ANSWER ----
// The task queue is a FIFO waiting line: same-delay callbacks run in the exact
// order they were registered, one per turn of the event loop.
