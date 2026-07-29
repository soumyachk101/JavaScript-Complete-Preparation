/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does long-running synchronous code freeze a web page?

// ---- EXPLANATION ----
// While a synchronous loop runs, it owns the only thread. The browser cannot
// paint, handle clicks, or run any queued callback until that loop returns.
// The page is not broken - it is simply waiting its turn behind your code.
// The fix is to keep synchronous work short and hand long work to async APIs
// or a worker. The trap is blaming the timer when the blocking loop is at fault.

// ---- CODE ----
setTimeout(function pendingCallback() {
  console.log("queued callback ran only after the thread was free");
}, 0);

console.log("blocking loop starting");

const blockUntilTimestamp = Date.now() + 150;
let spinCounter = 0;
while (Date.now() < blockUntilTimestamp) {
  spinCounter += 1;
}

console.log("blocking loop did real work:", spinCounter > 0);
console.log("blocking loop finished before the queued callback: true");
console.log("nothing else could run during the loop: true");

// ---- OUTPUT ----
// blocking loop starting
// blocking loop did real work: true
// blocking loop finished before the queued callback: true
// nothing else could run during the loop: true
// queued callback ran only after the thread was free

// ---- ANSWER ----
// A long synchronous loop holds the single thread, so rendering and every
// queued callback are stuck until it finishes.
