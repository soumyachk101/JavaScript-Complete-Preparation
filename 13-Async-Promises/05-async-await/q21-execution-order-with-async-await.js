/* =============================================================
   13-Async-Promises / 05-async-await / Q21
   ============================================================= */

// ---- QUESTION ----
// In what order do the lines run when synchronous code, `await` and setTimeout
// are mixed?

// ---- EXPLANATION ----
// The body of an async function runs synchronously up to the first `await`.
// Everything after that await is resumed as a microtask, and microtasks all run
// before any setTimeout callback. So the order is: all synchronous lines, then
// the resumed async bodies, then the timers. The trap is expecting the code after
// an await to run immediately after the awaited value is ready.

// ---- CODE ----
async function asyncSequence() {
  console.log("2. async body start (synchronous)");
  await null;
  console.log("5. after first await (microtask)");
  await null;
  console.log("6. after second await (microtask)");
}

console.log("1. script start");
asyncSequence();

setTimeout(function () {
  console.log("7. setTimeout callback (macrotask)");
}, 0);

Promise.resolve().then(function () {
  console.log("4. plain promise then (microtask)");
});

console.log("3. script end");

// ---- OUTPUT ----
// 1. script start
// 2. async body start (synchronous)
// 3. script end
// 5. after first await (microtask)
// 4. plain promise then (microtask)
// 6. after second await (microtask)
// 7. setTimeout callback (macrotask)

// ---- ANSWER ----
// Synchronous code first, then everything queued as microtasks (resumed awaits
// and .then callbacks), and only then setTimeout callbacks.
