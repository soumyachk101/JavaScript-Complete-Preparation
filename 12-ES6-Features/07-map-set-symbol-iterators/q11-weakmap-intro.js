/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q11
   ============================================================= */

// ---- QUESTION ----
// What is a WeakMap for, why must its keys be objects, and why does it have
// no size and no way to iterate it?

// ---- EXPLANATION ----
// A WeakMap stores key-value pairs where the key is held "weakly" - if
// nothing else in the program still references that key object, the engine
// is free to garbage-collect it, and its WeakMap entry disappears with it.
// This makes WeakMap useful for attaching extra data to an object (like a
// DOM node or a session object) without preventing that object from ever
// being cleaned up, avoiding a class of memory leaks a regular Map would
// cause. Because the whole point is tracking live object identity, keys
// must be objects (a primitive can't be weakly referenced) - and because
// entries can vanish at any moment via garbage collection, WeakMap
// deliberately has no size and is not iterable, so code can never observe
// how many entries currently exist.

// ---- CODE ----
let sessionUser = { name: "guest" };
const sessionDataByUser = new WeakMap();

sessionDataByUser.set(sessionUser, { loginCount: 3 });
console.log("session data:", sessionDataByUser.get(sessionUser));
console.log("has session:", sessionDataByUser.has(sessionUser));

try {
  sessionDataByUser.set("not-an-object", { loginCount: 1 });
} catch (primitiveKeyError) {
  console.log("primitive key rejected:", primitiveKeyError.message);
}

console.log("no size property:", sessionDataByUser.size);
console.log("no iteration - WeakMap is not iterable by design");

sessionDataByUser.delete(sessionUser);
console.log("after delete, has session:", sessionDataByUser.has(sessionUser));

// once sessionUser is no longer referenced anywhere else, the engine is
// free to garbage-collect the key object and drop any WeakMap entry for it
sessionUser = null;
console.log("reference cleared; entry (if any) becomes eligible for garbage collection");

// ---- OUTPUT ----
// session data: { loginCount: 3 }
// has session: true
// primitive key rejected: Invalid value used as weak map key
// no size property: undefined
// no iteration - WeakMap is not iterable by design
// after delete, has session: false
// reference cleared; entry (if any) becomes eligible for garbage collection

// ---- ANSWER ----
// WeakMap lets an object key be garbage-collected once nothing else
// references it, preventing leaks; that requires object-only keys and rules
// out size/iteration since the live entry count could change at any time.
