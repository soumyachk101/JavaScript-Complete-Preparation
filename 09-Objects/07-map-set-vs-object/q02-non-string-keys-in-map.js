/* =============================================================
   09-Objects / 07-map-set-vs-object / Q02
   ============================================================= */

// ---- QUESTION ----
// Can a Map use numbers, booleans or objects as keys?

// ---- EXPLANATION ----
// Yes. A Map accepts any value as a key and keeps its original type.
// A plain object cannot: every key you write is converted to a string first,
// so the number 1 and the string "1" become the same property.
// In a Map, 1 and "1" are two separate entries because the lookup uses the
// SameValueZero comparison, not string conversion.
// Common trap: reading a Map with the wrong type, for example map.get("1")
// after map.set(1, ...) returns undefined instead of the stored value.

// ---- CODE ----
const plainCounter = {};
plainCounter[1] = "number one";
plainCounter["1"] = "string one";
console.log("plain object collapsed the keys =", plainCounter);
console.log("plain object key list =", Object.keys(plainCounter));

const mixedKeyMap = new Map();
mixedKeyMap.set(1, "number one");
mixedKeyMap.set("1", "string one");
mixedKeyMap.set(true, "boolean true");
mixedKeyMap.set(null, "null key");

console.log("map kept both =", mixedKeyMap.size);
console.log("get number 1 =", mixedKeyMap.get(1));
console.log("get string 1 =", mixedKeyMap.get("1"));
console.log("get true =", mixedKeyMap.get(true));
console.log("get null =", mixedKeyMap.get(null));

// ---- OUTPUT ----
// plain object collapsed the keys = { '1': 'string one' }
// plain object key list = [ '1' ]
// map kept both = 4
// get number 1 = number one
// get string 1 = string one
// get true = boolean true
// get null = null key

// ---- ANSWER ----
// Yes, a Map keeps keys in their original type, so 1 and "1" are different keys, while a plain object turns every key into a string.
