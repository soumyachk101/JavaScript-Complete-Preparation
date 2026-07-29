/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q02
   ============================================================= */

// ---- QUESTION ----
// Why does { a: 1 } === { a: 1 } return false?

// ---- EXPLANATION ----
// === on objects compares ADDRESSES, not contents. Two object literals create
// two separate objects, so their addresses differ no matter how identical the
// contents look.
// Only comparing a variable with itself, or with another name pointing at the
// same object, gives true.

// ---- CODE ----
const firstObject = { a: 1 };
const secondObject = { a: 1 };
const thirdName = firstObject;

console.log("two identical literals:", firstObject === secondObject);
console.log("same object, two names:", firstObject === thirdName);
console.log("arrays too:", [1, 2] === [1, 2]);
console.log("empty objects:", {} === {});

// ---- OUTPUT ----
// two identical literals: false
// same object, two names: true
// arrays too: false
// empty objects: false

// ---- ANSWER ----
// === compares references, and two literals are two different objects.
