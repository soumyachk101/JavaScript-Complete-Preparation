/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q16
   ============================================================= */

// ---- QUESTION ----
// Why would anyone create an object with Object.create(null)?

// ---- EXPLANATION ----
// Object.create(null) makes an object with NO prototype, so it inherits nothing —
// no toString, no hasOwnProperty, no constructor.
// That makes it a clean dictionary: any user-supplied key can be stored without
// colliding with inherited names, and `in` checks cannot return surprising true values.
// Common trap: such an object has no methods at all, so console.log shows it as a
// null-prototype object and obj.hasOwnProperty(key) throws — use Object.hasOwn.

// ---- CODE ----
const normalDictionary = {};
const bareDictionary = Object.create(null);

console.log("'toString' in a normal object:", "toString" in normalDictionary);
console.log("'toString' in a bare object:", "toString" in bareDictionary);

normalDictionary.constructor = "user data";
bareDictionary.constructor = "user data";
console.log("normal object constructor value:", normalDictionary.constructor);
console.log("bare object constructor value:", bareDictionary.constructor);

console.log("bare object own keys:", Object.getOwnPropertyNames(bareDictionary));
console.log("bare object prototype:", Object.getPrototypeOf(bareDictionary));

try {
  bareDictionary.hasOwnProperty("constructor");
} catch (missingMethodError) {
  console.log("caught calling a missing inherited method:", missingMethodError.message);
}
console.log("safe ownership check:", Object.hasOwn(bareDictionary, "constructor"));

// ---- OUTPUT ----
// 'toString' in a normal object: true
// 'toString' in a bare object: false
// normal object constructor value: user data
// bare object constructor value: user data
// bare object own keys: [ 'constructor' ]
// bare object prototype: null
// caught calling a missing inherited method: bareDictionary.hasOwnProperty is not a function
// safe ownership check: true

// ---- ANSWER ----
// It creates a prototype-less object, ideal as a key/value map where inherited
// names like toString or constructor must never interfere.
