/* =============================================================
   09-Objects / 07-map-set-vs-object / Q11
   ============================================================= */

// ---- QUESTION ----
// What is a Set and how does it guarantee uniqueness?

// ---- EXPLANATION ----
// A Set is a collection of values with no duplicates. Adding a value that is
// already inside is simply ignored — no error, no second copy.
// Equality uses SameValueZero, which behaves like === except that NaN counts
// as equal to itself, so a Set can hold only one NaN.
// Sets keep insertion order and expose .size, just like a Map.
// Common trap: expecting objects to de-duplicate by content. Two identical
// looking object literals are different references, so both are stored.

// ---- CODE ----
const tagSet = new Set();
tagSet.add("javascript");
tagSet.add("node");
tagSet.add("javascript");
tagSet.add("node");

console.log("set contents =", tagSet);
console.log("set size =", tagSet.size);

console.log("add returns the set itself =", tagSet.add("web") === tagSet);

const oddValueSet = new Set([NaN, NaN, 0, -0, "1", 1]);
console.log("NaN and -0 collapse =", oddValueSet);
console.log("odd value set size =", oddValueSet.size);

const objectSet = new Set([{ id: 1 }, { id: 1 }]);
console.log("two lookalike objects stay separate =", objectSet.size);

// ---- OUTPUT ----
// set contents = Set(2) { 'javascript', 'node' }
// set size = 2
// add returns the set itself = true
// NaN and -0 collapse = Set(4) { NaN, 0, '1', 1 }
// odd value set size = 4
// two lookalike objects stay separate = 2

// ---- ANSWER ----
// A Set stores each value once using SameValueZero comparison, so duplicates are ignored, but distinct object references are never treated as duplicates.
