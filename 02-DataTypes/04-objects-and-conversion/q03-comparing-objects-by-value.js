/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you check whether two objects have the same contents?

// ---- EXPLANATION ----
// The quick trick is JSON.stringify(a) === JSON.stringify(b), but it is only
// safe when the key order matches and the values are plain JSON data.
// A written comparison - same number of keys, and every key equal - is
// predictable and does not depend on ordering.

// ---- CODE ----
const firstUser = { name: "Soumya", age: 25 };
const secondUser = { name: "Soumya", age: 25 };
const reordered = { age: 25, name: "Soumya" };

console.log("stringify, same order   :", JSON.stringify(firstUser) === JSON.stringify(secondUser));
console.log("stringify, different order:", JSON.stringify(firstUser) === JSON.stringify(reordered));

function shallowEqual(objectA, objectB) {
  const keysA = Object.keys(objectA);
  const keysB = Object.keys(objectB);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => objectA[key] === objectB[key]);
}

console.log("shallowEqual, same order   :", shallowEqual(firstUser, secondUser));
console.log("shallowEqual, different order:", shallowEqual(firstUser, reordered));

// ---- OUTPUT ----
// stringify, same order   : true
// stringify, different order: false
// shallowEqual, same order   : true
// shallowEqual, different order: true

// ---- ANSWER ----
// JSON.stringify works only for same-order plain data; a key-by-key comparison
// is order independent.
