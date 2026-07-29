/* =============================================================
   09-Objects / 01-object-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What data types can an object key actually be?

// ---- EXPLANATION ----
// An object key can only be one of two things: a string or a symbol. Nothing else.
// A number, boolean, or null used as a key gets converted to a string.
// So obj[1] and obj["1"] are exactly the same property. Forgetting this causes bugs.
// If you need object or number keys, you need to use a Map instead.

// ---- CODE ----
const mixedKeyObject = {};
mixedKeyObject[1] = "stored with a number";
mixedKeyObject[true] = "stored with a boolean";
mixedKeyObject[null] = "stored with null";

console.log("all keys =", Object.keys(mixedKeyObject));
console.log("type of each key =", Object.keys(mixedKeyObject).map(k => typeof k));
console.log("obj[1] === obj['1'] ->", mixedKeyObject[1] === mixedKeyObject["1"]);

// ---- OUTPUT ----
// all keys = [ '1', 'true', 'null' ]
// type of each key = [ 'string', 'string', 'string' ]
// obj[1] === obj['1'] -> true

// ---- ANSWER ----
// A key can only be a string or a symbol; everything else is automatically converted to a string.
