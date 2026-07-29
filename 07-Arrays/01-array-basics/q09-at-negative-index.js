/* =============================================================
   07-Arrays / 01-array-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// Use the at() method with positive and negative indexes to read the first, last
// and second-to-last elements of an array.

// ---- EXPLANATION ----
// at() is a modern (ES2022) method that supports negative indexes.
// at(-1) means the last element, at(-2) means the one before it - just like Python.
// Internally it computes length + negativeIndex, so the code is much cleaner
// than writing length - 1.
// Trap: at() returns undefined when out of range, not an error - so you still need to check.
// It's available in Node v22, but not in very old browsers.

// ---- CODE ----
const orderQueue = ["order-1", "order-2", "order-3", "order-4"];

console.log("at(0) ->", orderQueue.at(0));
console.log("at(-1) last ->", orderQueue.at(-1));
console.log("at(-2) second last ->", orderQueue.at(-2));
console.log("at(10) out of range ->", orderQueue.at(10));
console.log("at(-99) out of range ->", orderQueue.at(-99));

const emptyQueue = [];
console.log("empty at(-1) ->", emptyQueue.at(-1));

// ---- OUTPUT ----
// at(0) -> order-1
// at(-1) last -> order-4
// at(-2) second last -> order-3
// at(10) out of range -> undefined
// at(-99) out of range -> undefined
// empty at(-1) -> undefined

// ---- ANSWER ----
// at(-1) gives you the last element, whereas bracket [-1] does not.
// Out of range returns undefined.
