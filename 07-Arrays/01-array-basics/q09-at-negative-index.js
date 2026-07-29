/* =============================================================
   07-Arrays / 01-array-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// Use the at() method with positive and negative indexes to read the first, last
// and second-to-last elements of an array.

// ---- BEKKHA (Bangla) ----
// at() holo modern (ES2022) method ja negative index support kore.
// at(-1) mane shesh element, at(-2) mane tar age-r ta - ekdom Python-er moto.
// Bhitore eta length + negativeIndex hisheb kore, tai code onek porishkar hoy
// length - 1 lekhar cheye.
// Trap: at() range-er baire gele undefined dey, error noy - tai check kora lage.
// Node v22-e eta ache, kintu khub purano browser-e nei.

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

// ---- UTTOR (short answer) ----
// at(-1) diye shesh element pawa jay, bracket [-1] diye jay na.
// Range-er baire gele undefined.
