/* =============================================================
   06-Functions / 04-scope-and-closure / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you build a counter factory using a closure so the count survives between calls without a global variable?

// ---- EXPLANATION ----
// Inside createCounter, counterValue is a local variable, but the returned function holds it via closure.
// So its value survives and grows across calls, without needing a global variable.
// The problem with a global counter: other code could accidentally change it.
// Common bug: returning counterValue itself (a number copy) - then updates
// aren't visible outside, a function must be returned instead.
// Here, both increment and reset work on the same closure variable.

// ---- CODE ----
function createCounter(startValue) {
  let counterValue = startValue;

  return function increment() {
    counterValue = counterValue + 1;
    return counterValue;
  };
}

const pageVisitCounter = createCounter(0);
console.log("first call ->", pageVisitCounter());
console.log("second call ->", pageVisitCounter());
console.log("third call ->", pageVisitCounter());

const orderCounter = createCounter(100);
console.log("order counter first ->", orderCounter());
console.log("page counter still its own ->", pageVisitCounter());

try {
  console.log(counterValue);
} catch (error) {
  console.log("counterValue is private ->", error.message);
}

// ---- OUTPUT ----
// first call -> 1
// second call -> 2
// third call -> 3
// order counter first -> 101
// page counter still its own -> 4
// counterValue is private -> counterValue is not defined

// ---- ANSWER ----
// A closure keeps counterValue alive, so the counter works without a global, and it can't be touched from outside.
