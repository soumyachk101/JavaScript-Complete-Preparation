/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q03
   ============================================================= */

// ---- QUESTION ----
// Can a Map use an object, a function, and a number as keys in the same
// collection, and how is key identity decided for object keys?

// ---- EXPLANATION ----
// Unlike plain object property names, which are always coerced to strings
// (or symbols), a Map keeps whatever key type you give it - objects,
// functions, numbers, booleans, anything. For object and function keys,
// identity is by reference: two different objects that happen to look the
// same (same shape, same property values) are still two different keys,
// because the Map compares references, not deep equality.

// ---- CODE ----
const configObject = { role: "config" };
const handlerFunction = function greetHandler() {};

const mixedKeyMap = new Map();
mixedKeyMap.set(configObject, "the one true config");
mixedKeyMap.set(handlerFunction, "click handler");
mixedKeyMap.set(42, "the answer");

console.log("get by object reference:", mixedKeyMap.get(configObject));
console.log("get by function reference:", mixedKeyMap.get(handlerFunction));
console.log("get by number key:", mixedKeyMap.get(42));
console.log("map size:", mixedKeyMap.size);

// key identity is by reference, not by shape
const lookalikeObject = { role: "config" };
console.log("lookalike has the same shape:", JSON.stringify(lookalikeObject) === JSON.stringify(configObject));
console.log("get by lookalike object (different reference):", mixedKeyMap.get(lookalikeObject));
console.log("has lookalike object:", mixedKeyMap.has(lookalikeObject));

// ---- OUTPUT ----
// get by object reference: the one true config
// get by function reference: click handler
// get by number key: the answer
// map size: 3
// lookalike has the same shape: true
// get by lookalike object (different reference): undefined
// has lookalike object: false

// ---- ANSWER ----
// A Map can use objects, functions, and numbers as keys in one collection;
// object/function keys are matched by reference, so two separately created
// objects with identical shape count as two distinct keys.
