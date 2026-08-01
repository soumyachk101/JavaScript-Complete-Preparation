/* =============================================================
   13-Async-Promises / 08-practice-async / Q17
   ============================================================= */

// ---- QUESTION ----
// One async function awaits a resolved value while a separate `.then` chain
// runs alongside it - in what order do their log lines interleave?

// ---- EXPLANATION ----
// Calling an async function runs it synchronously up to its first `await`,
// exactly like any other function call. That first `await` then schedules the
// rest of the function as a microtask and returns control to whoever called
// it. A `.then` chain registered right after schedules its own microtask too,
// and each further `.then` only gets queued once the one before it finishes -
// so the two chains interleave one microtask at a time, in the order each
// step actually became ready, not in the order they were written.

// ---- CODE ----
async function asyncFlow() {
  console.log("asyncFlow: before first await");
  await null;
  console.log("asyncFlow: after first await");
}

console.log("sync: start");

asyncFlow();

Promise.resolve()
  .then(() => console.log("then-chain: step 1"))
  .then(() => console.log("then-chain: step 2"));

console.log("sync: end");

// ---- OUTPUT ----
// sync: start
// asyncFlow: before first await
// sync: end
// asyncFlow: after first await
// then-chain: step 1
// then-chain: step 2

// ---- ANSWER ----
// Sync code runs first, then microtasks interleave in the order each became
// ready: the async function's post-await line lands before the chain's step 1
// because it was scheduled first, and step 2 waits for step 1 to finish.
