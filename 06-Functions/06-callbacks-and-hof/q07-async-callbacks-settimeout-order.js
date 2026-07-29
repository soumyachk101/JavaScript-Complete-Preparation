/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q07
   ============================================================= */

// ---- QUESTION ----
// What is an asynchronous callback, and why does a setTimeout callback with 0 ms still run after all the synchronous code?

// ---- EXPLANATION ----
// A setTimeout callback goes to the event loop's task queue, it doesn't run immediately.
// Nothing is taken from the queue until the call stack is empty - so even with
// 0ms, the callback runs AFTER all synchronous lines.
// Delay means "won't run before this many ms", not "will run at exactly this many ms".
// Common bug: reading a variable right after setTimeout and thinking the value
// has arrived - at that point the value is still old.

// ---- CODE ----
console.log("1 - script start");

setTimeout(function timerZero() {
  console.log("4 - setTimeout with 0 ms fired");
}, 0);

setTimeout(function timerHundred() {
  console.log("5 - setTimeout with 100 ms fired");
  console.log("6 - fetchedUserName is now:", fetchedUserName);
}, 100);

let fetchedUserName = "not loaded yet";

setTimeout(() => {
  fetchedUserName = "Soumya";
}, 50);

console.log("2 - synchronous work is still running");
console.log("3 - fetchedUserName right now:", fetchedUserName);

// ---- OUTPUT ----
// 1 - script start
// 2 - synchronous work is still running
// 3 - fetchedUserName right now: not loaded yet
// 4 - setTimeout with 0 ms fired
// 5 - setTimeout with 100 ms fired
// 6 - fetchedUserName is now: Soumya

// ---- ANSWER ----
// A setTimeout callback is async - it runs after all sync code finishes, even with 0ms.
// Delay = minimum wait, not the exact time.
