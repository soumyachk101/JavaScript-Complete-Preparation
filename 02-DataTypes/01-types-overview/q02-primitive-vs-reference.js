/* =============================================================
   02-DataTypes / 01-types-overview / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between a primitive and a reference type?

// ---- EXPLANATION ----
// A primitive is copied by value: the new variable gets its own independent
// copy, so changing one never affects the other.
// An object is copied by reference: both variables point at the same thing in
// memory, so a change through one is visible through the other.
// Almost every "why did my original array change?" bug comes from this.

// ---- CODE ----
let originalNumber = 10;
let copiedNumber = originalNumber;
copiedNumber = 99;
console.log("primitive -> original:", originalNumber, "| copy:", copiedNumber);

const originalList = [1, 2, 3];
const copiedList = originalList;
copiedList.push(4);
console.log("reference -> original:", originalList, "| copy:", copiedList);
console.log("same object in memory?", originalList === copiedList);

// ---- OUTPUT ----
// primitive -> original: 10 | copy: 99
// reference -> original: [ 1, 2, 3, 4 ] | copy: [ 1, 2, 3, 4 ]
// same object in memory? true

// ---- ANSWER ----
// Primitives are copied by value and stay independent; objects share one
// reference, so both names see the same change.
