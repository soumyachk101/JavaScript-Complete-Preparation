/* =============================================================
   13-Async-Promises / 08-practice-async / Q08
   ============================================================= */

// ---- QUESTION ----
// JavaScript has no built-in `sleep` function - how do you build one, and does
// awaiting it block anything other than the function that awaits it?

// ---- EXPLANATION ----
// A delay helper wraps setTimeout in a Promise that resolves once the timer
// fires; there is nothing to resolve it with, so it settles with undefined.
// Calling it does not pause the program - only `await`-ing the promise it
// returns pauses that one async function, while everything else keeps
// running. A second helper builds on top of it to resolve with an actual
// value instead of undefined.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function delayValue(milliseconds, value) {
  return delay(milliseconds).then(() => value);
}

async function main() {
  console.log("1. synchronous start");
  const pendingDelay = delay(20);
  console.log("2. delay(20) called - this line runs before the timer fires");
  await pendingDelay;
  console.log("3. resumed here once 20ms elapsed, delay resolved with:", await pendingDelay);

  const greeting = await delayValue(20, "hello after a delay");
  console.log("4.", greeting);
}

main();

// ---- OUTPUT ----
// 1. synchronous start
// 2. delay(20) called - this line runs before the timer fires
// 3. resumed here once 20ms elapsed, delay resolved with: undefined
// 4. hello after a delay

// ---- ANSWER ----
// delay(ms) wraps setTimeout in a Promise; only the `await` on it pauses,
// resolving with undefined unless a helper layers a value on top.
