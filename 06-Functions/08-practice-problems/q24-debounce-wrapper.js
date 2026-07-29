/* =============================================================
   06-Functions / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Write a debounce helper that runs a function only after the calls have stopped for a given delay.

// ---- EXPLANATION ----
// Debounce keeps a timer id in a closure and clears it every time a new call arrives.
// Only the call that survives the full quiet period actually fires the wrapped function.
// The wrapper must forward its arguments, otherwise the wrapped function runs with nothing to work on.
// WHY: it is how search-as-you-type boxes avoid firing one request per keystroke.
// Common trap: declaring the timer id inside the wrapper instead of the closure - then nothing is ever cleared.

// ---- CODE ----
function debounce(wrappedFunction, delayInMs) {
  let pendingTimerId = null;
  return function (...forwardedArguments) {
    clearTimeout(pendingTimerId);
    pendingTimerId = setTimeout(() => {
      wrappedFunction(...forwardedArguments);
    }, delayInMs);
  };
}

let searchRunCount = 0;
function runSearch(searchTerm) {
  searchRunCount++;
  console.log("SEARCH RAN for:", searchTerm);
}

const debouncedSearch = debounce(runSearch, 60);

console.log("typing four characters quickly ...");
debouncedSearch("j");
debouncedSearch("ja");
debouncedSearch("jav");
debouncedSearch("java");
console.log("synchronous code finished, nothing has run yet, count =", searchRunCount);

setTimeout(() => {
  console.log("after the quiet period, run count =", searchRunCount);
  console.log("a later burst starts a new quiet period");
  debouncedSearch("script");
}, 150);

setTimeout(() => {
  console.log("final run count =", searchRunCount);
}, 300);

// ---- OUTPUT ----
// typing four characters quickly ...
// synchronous code finished, nothing has run yet, count = 0
// SEARCH RAN for: java
// after the quiet period, run count = 1
// a later burst starts a new quiet period
// SEARCH RAN for: script
// final run count = 2

// ---- ANSWER ----
// Store the timer id in a closure, clear it on every call, and set a fresh timer.
// Only the last call in a burst survives, so a burst of N calls runs the function once.
