/* =============================================================
   06-Functions / 04-scope-and-closure / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you build a counter factory using a closure so the count survives between calls without a global variable?

// ---- BEKKHA (Bangla) ----
// createCounter er bhitor counterValue ekta local variable, kintu return kora function ta oke closure e dhore rakhe.
// Tai protita call e value bache thake ar bare, global variable lagey na.
// Global counter er problem: onno kono code seta accidentally change kore dite pare.
// Common bug: counterValue ke return kore dewa (number copy) - tokhon update ar bahire dekha jay na, function return korte hoy.
// Ekhane increment ar reset dutoi same closure variable e kaj kore.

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

// ---- UTTOR (short answer) ----
// Closure counterValue ke bachiye rakhe, tai global chara counter kaj kore ar baire theke ta touch kora jay na.
