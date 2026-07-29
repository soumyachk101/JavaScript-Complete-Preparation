/* =============================================================
   09-Objects / 07-map-set-vs-object / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when an object is used as a Map key?

// ---- EXPLANATION ----
// A Map compares object keys by REFERENCE, not by content. Two objects that
// look identical are still two different keys, because they are two different
// places in memory.
// This is useful for attaching extra data to an existing object without adding
// a property to it, for example caching a computed score per user object.
// Common trap: creating a fresh object literal at lookup time. It has the same
// fields but a different reference, so .get() returns undefined.

// ---- CODE ----
const firstUser = { id: 1, name: "Ravi" };
const secondUser = { id: 2, name: "Meera" };

const lastLoginMap = new Map();
lastLoginMap.set(firstUser, "monday");
lastLoginMap.set(secondUser, "tuesday");

console.log("map size =", lastLoginMap.size);
console.log("lookup with same reference =", lastLoginMap.get(firstUser));

const lookalikeUser = { id: 1, name: "Ravi" };
console.log("lookalike is equal by content? =", lookalikeUser.id === firstUser.id);
console.log("lookup with lookalike =", lastLoginMap.get(lookalikeUser));
console.log("has lookalike =", lastLoginMap.has(lookalikeUser));

// the original objects were never modified
console.log("first user object =", firstUser);

// ---- OUTPUT ----
// map size = 2
// lookup with same reference = monday
// lookalike is equal by content? = true
// lookup with lookalike = undefined
// has lookalike = false
// first user object = { id: 1, name: 'Ravi' }

// ---- ANSWER ----
// Object keys in a Map are matched by reference, so only the exact same object finds the entry; a lookalike copy does not.
