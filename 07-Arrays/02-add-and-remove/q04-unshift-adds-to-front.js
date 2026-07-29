/* =============================================================
   07-Arrays / 02-add-and-remove / Q04
   ============================================================= */

// ---- QUESTION ----
// A VIP customer arrives and must be placed at the front of the waiting queue.
// Use unshift() and show both the returned value and the updated queue.

// ---- EXPLANATION ----
// unshift() places a new item at the FRONT (index 0) of the array.
// Like push(), it returns the new LENGTH, not the array.
// Easy rule to remember: push/unshift -> return a number, pop/shift -> return a value.
// After unshift(), all the old items shift one position back, so their indexes increase.
// The original array is mutated, so there's no need to create a new variable.

// ---- CODE ----
const customerQueue = ["Karim", "Jamal"];
console.log("Start customerQueue ->", customerQueue);

const newLength = customerQueue.unshift("VIP-Sadia");

console.log("unshift() returned ->", newLength);
console.log("After unshift customerQueue ->", customerQueue);
console.log("Index of Karim now ->", customerQueue.indexOf("Karim"));

// ---- OUTPUT ----
// Start customerQueue -> [ 'Karim', 'Jamal' ]
// unshift() returned -> 3
// After unshift customerQueue -> [ 'VIP-Sadia', 'Karim', 'Jamal' ]
// Index of Karim now -> 1

// ---- ANSWER ----
// unshift() adds to the front and returns the new length.
// The remaining items' indexes all increase by one.
