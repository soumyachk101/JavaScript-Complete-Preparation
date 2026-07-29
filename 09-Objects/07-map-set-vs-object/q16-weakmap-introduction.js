/* =============================================================
   09-Objects / 07-map-set-vs-object / Q16
   ============================================================= */

// ---- QUESTION ----
// What is a WeakMap and how is it different from a Map?

// ---- EXPLANATION ----
// A WeakMap is a key-value store whose keys MUST be objects and are held
// weakly: if nothing else in the program refers to a key object, the garbage
// collector may remove that entry on its own.
// Because entries can disappear at any moment, a WeakMap is deliberately not
// iterable and has no .size, .keys() or .clear() — only get, set, has, delete.
// Common trap: passing a primitive such as a string or number as the key. That
// throws a TypeError, unlike a Map which happily accepts it.

// ---- CODE ----
const sessionData = new WeakMap();
const currentUser = { name: "Ravi" };

sessionData.set(currentUser, { token: "abc123", role: "admin" });
console.log("has entry =", sessionData.has(currentUser));
console.log("stored role =", sessionData.get(currentUser).role);

try {
  sessionData.set("plain-string-key", "value");
} catch (weakMapError) {
  console.log("primitive key rejected:", weakMapError.message);
}

console.log("size property =", sessionData.size);
console.log("keys method =", typeof sessionData.keys);

const regularMap = new Map();
regularMap.set("plain-string-key", "value");
console.log("a Map accepts the same key =", regularMap.get("plain-string-key"));

console.log("delete the entry =", sessionData.delete(currentUser));
console.log("has entry after delete =", sessionData.has(currentUser));

// ---- OUTPUT ----
// has entry = true
// stored role = admin
// primitive key rejected: Invalid value used as weak map key
// size property = undefined
// keys method = undefined
// a Map accepts the same key = value
// delete the entry = true
// has entry after delete = false

// ---- ANSWER ----
// A WeakMap only takes object keys, holds them weakly so entries can be garbage collected, and offers no iteration, no .size and only get/set/has/delete.
