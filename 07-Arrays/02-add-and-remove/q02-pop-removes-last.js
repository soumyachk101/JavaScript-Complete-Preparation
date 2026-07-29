/* =============================================================
   07-Arrays / 02-add-and-remove / Q02
   ============================================================= */

// ---- QUESTION ----
// Take a stack of plates stored in an array and remove the last plate using pop().
// Print the removed plate and the remaining array.

// ---- BEKKHA (Bangla) ----
// pop() array-er sesh item ta soriye dey ebong SEI item ta return kore.
// push() return kore number (length), kintu pop() return kore actual value.
// Ei difference ta mone rakha khub jaruri, exam-e barbar ashe.
// pop() original array-ke mutate kore, mane length ek kome jay.
// Stack (LIFO) banate push + pop jora-tai use hoy - sesh-e dhukiye sesh theke ber kora.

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

// ---- UTTOR (short answer) ----
// pop() sesh item remove kore ebong sei removed item ta return kore.
// push() dey length, pop() dey value - eta-i main difference.
