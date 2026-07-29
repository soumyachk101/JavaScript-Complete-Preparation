/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q10
   ============================================================= */

// ---- QUESTION ----
// What is the difference between emptying a const array with length = 0 and
// trying to replace it with a brand new [] ?

// ---- EXPLANATION ----
// cart.length = 0 -- this empties the SAME OLD array, the reference stays
// the same, so it works with const. cart = [] -- this tries to give a NEW
// array's reference, so it's a TypeError.
// Practical implication: if another place holds a reference to that array,
// length = 0 will also show it as empty there, but with = [] they would
// still be looking at the old array.

// ---- CODE ----
const pendingTasks = ["write code", "test code", "ship code"];
const anotherReferenceToTasks = pendingTasks;

console.log("Start:", pendingTasks);

pendingTasks.length = 0;
console.log("After length = 0:", pendingTasks);
console.log("The other reference also sees it empty:", anotherReferenceToTasks);

try {
  pendingTasks = [];
} catch (thrownError) {
  console.log("Assigning a new array threw:", thrownError.name);
}

// ---- OUTPUT ----
// Start: [ 'write code', 'test code', 'ship code' ]
// After length = 0: []
// The other reference also sees it empty: []
// Assigning a new array threw: TypeError

// ---- ANSWER ----
// length = 0 empties the same old array (works), = [] wants a new
// reference (TypeError).
