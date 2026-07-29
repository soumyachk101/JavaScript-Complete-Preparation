/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you implement debounce with setTimeout so that a rapidly repeated call only runs once after the calls stop?

// ---- EXPLANATION ----
// Debounce means: as long as calls keep coming, the timer keeps resetting;
// only once the wait time passes silently after the last call does the actual function run.
// Use case: not hitting an API on every keypress in a search box, only after typing stops.
// Implementation: keep timerId in a closure, clearTimeout on every call then a new setTimeout.
// Common bug: declaring timerId INSIDE the returned function - then every call
// creates a new variable, the old timer never gets cancelled, and debounce doesn't work.

// ---- CODE ----
function debounceFunction(originalFunction, waitMilliseconds) {
  let timerId = null; // must live outside the returned function
  return function debouncedVersion(...callArguments) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      originalFunction(...callArguments);
    }, waitMilliseconds);
  };
}

function runSearch(searchText) {
  console.log("SEARCH FIRED for:", searchText);
}

const debouncedSearch = debounceFunction(runSearch, 100);

console.log("user starts typing ...");
debouncedSearch("j");
setTimeout(() => {
  console.log("typed: ja");
  debouncedSearch("ja");
}, 30);
setTimeout(() => {
  console.log("typed: jav");
  debouncedSearch("jav");
}, 60);
setTimeout(() => {
  console.log("typed: java");
  debouncedSearch("java");
}, 90);

setTimeout(() => {
  console.log("four keypresses happened, but the search fired only once above");
}, 300);

console.log("sync code finished, timers are pending");

// ---- OUTPUT ----
// user starts typing ...
// sync code finished, timers are pending
// typed: ja
// typed: jav
// typed: java
// SEARCH FIRED for: java
// four keypresses happened, but the search fired only once above

// ---- ANSWER ----
// Debounce resets the timer on every call, running only once after calls stop.
// timerId must live in a closure, otherwise clearTimeout won't work.
