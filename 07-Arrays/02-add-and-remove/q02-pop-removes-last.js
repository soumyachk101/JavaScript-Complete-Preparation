/* =============================================================
   07-Arrays / 02-add-and-remove / Q02
   ============================================================= */

// ---- QUESTION ----
// Take a stack of plates stored in an array and remove the last plate using pop().
// Print the removed plate and the remaining array.

// ---- EXPLANATION ----
// pop() removes the last element of the array and returns that removed item.
// push() returns a number (the length), but pop() returns the actual value.
// This difference is very important to remember, it comes up often in interviews.
// pop() mutates the original array, meaning the length decreases by one.
// push + pop together are used to build a stack (LIFO) - add at the end, remove from the end.

// ---- CODE ----
const plateStack = ["steel-plate", "glass-plate", "ceramic-plate"];
console.log("Start plateStack ->", plateStack);

const removedPlate = plateStack.pop();

console.log("pop() returned ->", removedPlate);
console.log("After pop plateStack ->", plateStack);
console.log("plateStack.length ->", plateStack.length);

// ---- OUTPUT ----
// Start plateStack -> [ 'steel-plate', 'glass-plate', 'ceramic-plate' ]
// pop() returned -> ceramic-plate
// After pop plateStack -> [ 'steel-plate', 'glass-plate' ]
// plateStack.length -> 2

// ---- ANSWER ----
// pop() removes the last item and returns that removed item.
// push() gives length, pop() gives the value - that's the main difference.
