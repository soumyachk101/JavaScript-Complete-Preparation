/* =============================================================
   07-Arrays / 01-array-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// Create an array with new Array(3) and show that its length is 3 but it contains
// no real elements at all.

// ---- EXPLANATION ----
// new Array(3) does not mean "an array with 3 elements" - it means "an empty array with length 3".
// There are no actual indexes inside, only the length property is set to 3 - these are called holes.
// The Node console shows this as [ <3 empty items> ], meaning empty slots.
// Trap: requesting emptySlots[0] gives undefined, but index 0 doesn't actually exist -
// proof: Object.keys() returns an empty array, and forEach never runs even once.
// So don't assume that a length of 3 means there are 3 actual values.

// ---- CODE ----
const emptySlots = new Array(3);

console.log("emptySlots ->", emptySlots);
console.log("length ->", emptySlots.length);
console.log("emptySlots[0] ->", emptySlots[0]);
console.log("has index 0 ->", 0 in emptySlots);
console.log("real keys ->", Object.keys(emptySlots));

let visitCount = 0;
emptySlots.forEach(function countVisit() {
  visitCount = visitCount + 1;
});
console.log("forEach ran times ->", visitCount);

// ---- OUTPUT ----
// emptySlots -> [ <3 empty items> ]
// length -> 3
// emptySlots[0] -> undefined
// has index 0 -> false
// real keys -> []
// forEach ran times -> 0

// ---- ANSWER ----
// new Array(3) only creates a length of 3, it doesn't create any elements.
// forEach skips over those holes.
