/* =============================================================
   03-Operators / 02-assignment / Q14
   ============================================================= */

// ---- QUESTION ----
// When you assign one object to another variable, what is actually copied?

// ---- EXPLANATION ----
// Primitives (number, string, boolean, null, undefined, symbol, bigint) are
// copied by VALUE, so the two variables are independent afterwards.
// Objects and arrays are copied by REFERENCE: both names point at the same
// memory, so a change through one is visible through the other.
// { ...source } and Array.from make a SHALLOW copy - the top level is new but
// nested objects are still shared.
// structuredClone gives a real deep copy in modern Node and browsers.

// ---- CODE ----
// Primitives are independent.
let originalCount = 10;
let copiedCount = originalCount;
copiedCount += 5;
console.log("primitive - original:", originalCount, "| copy:", copiedCount);

// Objects share one reference.
const originalCart = { itemCount: 1, owner: { name: "Ada" } };
const aliasedCart = originalCart;
aliasedCart.itemCount = 99;
console.log("reference - original.itemCount:", originalCart.itemCount);
console.log("same object?:", originalCart === aliasedCart);

// Shallow copy: top level detached, nested still shared.
const shallowCopy = { ...originalCart };
shallowCopy.itemCount = 1;
shallowCopy.owner.name = "Grace";
console.log("after shallow copy - original.itemCount:", originalCart.itemCount);
console.log("after shallow copy - original.owner.name:", originalCart.owner.name);
console.log("nested shared?:", shallowCopy.owner === originalCart.owner);

// Deep copy detaches everything.
const deepCopy = structuredClone(originalCart);
deepCopy.owner.name = "Alan";
console.log("after deep copy - original.owner.name:", originalCart.owner.name);
console.log("nested shared?:", deepCopy.owner === originalCart.owner);

// ---- OUTPUT ----
// primitive - original: 10 | copy: 15
// reference - original.itemCount: 99
// same object?: true
// after shallow copy - original.itemCount: 99
// after shallow copy - original.owner.name: Grace
// nested shared?: true
// after deep copy - original.owner.name: Grace
// nested shared?: false

// ---- ANSWER ----
// Assignment copies primitives by value and objects by reference; use spread for
// a shallow copy and structuredClone for a deep one.
