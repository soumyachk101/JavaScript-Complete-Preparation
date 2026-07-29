/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q10
   ============================================================= */

// ---- QUESTION ----
// What does the event loop actually do, in plain words?

// ---- EXPLANATION ----
// The event loop is a simple repeating check: "is the call stack empty? if yes,
// take the next waiting callback and push it on the stack". That is all. It
// does not run code in parallel and it cannot interrupt a running function.
// Timers and I/O are handled outside your thread, and their callbacks just get
// parked in a queue. The trap is picturing the loop as a background worker.

// ---- CODE ----
function describeEventLoopStep(stepNumber, description) {
  console.log("event loop step " + stepNumber + ": " + description);
}

describeEventLoopStep(1, "run the whole script on the call stack");

setTimeout(function parkedCallback() {
  describeEventLoopStep(3, "stack is empty -> pull callback from the queue");
  describeEventLoopStep(4, "run that callback on the call stack");
  console.log("callbacks only ever run when the stack is empty:", true);
}, 0);

describeEventLoopStep(2, "timer callback is parked in the task queue");
console.log("script finished, call stack is now empty");

// ---- OUTPUT ----
// event loop step 1: run the whole script on the call stack
// event loop step 2: timer callback is parked in the task queue
// script finished, call stack is now empty
// event loop step 3: stack is empty -> pull callback from the queue
// event loop step 4: run that callback on the call stack
// callbacks only ever run when the stack is empty: true

// ---- ANSWER ----
// The event loop repeatedly waits for an empty call stack, then moves one
// queued callback onto it - a dispatcher, not a parallel worker.
