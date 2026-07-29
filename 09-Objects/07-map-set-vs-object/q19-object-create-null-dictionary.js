/* =============================================================
   09-Objects / 07-map-set-vs-object / Q19
   ============================================================= */

// ---- QUESTION ----
// How does Object.create(null) fix the inherited-key problem, and how does it
// compare with using a Map?

// ---- EXPLANATION ----
// Object.create(null) builds an object with NO prototype, so it inherits
// nothing. "toString" and "constructor" are then just ordinary free key names,
// which makes it a safe bare dictionary for untrusted input.
// The price is that the object also loses every helper it would normally
// inherit, so obj.hasOwnProperty(...) throws and you must use
// Object.hasOwn(obj, key) or Object.keys instead.
// Common trap: keys are still converted to strings here, so this only fixes the
// prototype collision. If you also need non-string keys, insertion order or
// .size, reach for a Map.

// ---- CODE ----
const bareDictionary = Object.create(null);
bareDictionary.toString = "a normal value now";
bareDictionary.username = "ravi";

console.log("prototype =", Object.getPrototypeOf(bareDictionary));
console.log("toString value =", bareDictionary.toString);
console.log("unset key is undefined =", bareDictionary.constructor);
console.log("own keys =", Object.keys(bareDictionary));

try {
  bareDictionary.hasOwnProperty("username");
} catch (missingHelperError) {
  console.log("inherited helper is gone:", missingHelperError.message);
}
console.log("safe check instead =", Object.hasOwn(bareDictionary, "username"));

// keys are still stringified, unlike in a Map
bareDictionary[7] = "seven";
console.log("numeric key became =", typeof Object.keys(bareDictionary)[0]);

const safeMap = new Map([[7, "seven"]]);
console.log("map kept the number key =", typeof [...safeMap.keys()][0]);

// ---- OUTPUT ----
// prototype = null
// toString value = a normal value now
// unset key is undefined = undefined
// own keys = [ 'toString', 'username' ]
// inherited helper is gone: bareDictionary.hasOwnProperty is not a function
// safe check instead = true
// numeric key became = string
// map kept the number key = number

// ---- ANSWER ----
// Object.create(null) removes the prototype so no key is inherited, but keys are still strings and the built-in helpers are gone; a Map solves the same collision plus key types, order and size.
