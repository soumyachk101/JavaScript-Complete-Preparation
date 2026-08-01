/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you compute the union, intersection, and difference of two Sets?

// ---- EXPLANATION ----
// Union is "everything in either Set", intersection is "only what's in
// both", and difference is "what's in the first but not the second". These
// can be built manually with spread + filter/has checks, or, as of newer
// JavaScript engines (Node v22 included), Set.prototype has native union,
// intersection, and difference methods. Checking typeof before using a
// newer method is a defensive habit for code that might run on an older
// engine, even when you're fairly sure the feature exists.

// ---- CODE ----
const morningShift = new Set(["amy", "ben", "cara"]);
const eveningShift = new Set(["ben", "dan", "amy"]);

const hasNativeSetMethods = typeof morningShift.union === "function";
console.log("native Set.prototype.union available:", hasNativeSetMethods);

const unionOfShifts = hasNativeSetMethods
  ? morningShift.union(eveningShift)
  : new Set([...morningShift, ...eveningShift]);

const intersectionOfShifts = hasNativeSetMethods
  ? morningShift.intersection(eveningShift)
  : new Set([...morningShift].filter((worker) => eveningShift.has(worker)));

const differenceMorningOnly = hasNativeSetMethods
  ? morningShift.difference(eveningShift)
  : new Set([...morningShift].filter((worker) => !eveningShift.has(worker)));

console.log("union:", unionOfShifts);
console.log("intersection:", intersectionOfShifts);
console.log("morning only (difference):", differenceMorningOnly);

// ---- OUTPUT ----
// native Set.prototype.union available: true
// union: Set(4) { 'amy', 'ben', 'cara', 'dan' }
// intersection: Set(2) { 'amy', 'ben' }
// morning only (difference): Set(1) { 'cara' }

// ---- ANSWER ----
// Node v22 has native Set.prototype.union/intersection/difference; guard
// with a typeof check and fall back to spread + filter when unavailable.
