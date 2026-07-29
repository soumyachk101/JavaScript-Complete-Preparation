/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q08
   ============================================================= */

// ---- QUESTION ----
// If several timers are registered with different delays, in what order do
// their callbacks run?

// ---- EXPLANATION ----
// Registration order does not decide anything; the requested delay does. Each
// timer becomes ready when its delay has elapsed, and the event loop takes
// ready callbacks in the order they became ready. So a timer written last but
// with the smallest delay runs first. The trap is expecting the callbacks in
// the order you typed them.

// ---- CODE ----
const firingOrder = [];

setTimeout(function slowCallback() {
  firingOrder.push("delay 40");
  console.log("callback with delay 40");
}, 40);

setTimeout(function mediumCallback() {
  firingOrder.push("delay 20");
  console.log("callback with delay 20");
}, 20);

setTimeout(function fastCallback() {
  firingOrder.push("delay 0");
  console.log("callback with delay 0");
  setTimeout(function reportOrder() {
    console.log("firing order:", firingOrder.join(" -> "));
  }, 60);
}, 0);

console.log("all three timers registered in the order 40, 20, 0");

// ---- OUTPUT ----
// all three timers registered in the order 40, 20, 0
// callback with delay 0
// callback with delay 20
// callback with delay 40
// firing order: delay 0 -> delay 20 -> delay 40

// ---- ANSWER ----
// Timers fire by shortest remaining delay, not by the order they were written.
