/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q12
   ============================================================= */

// ---- QUESTION ----
// What is a WeakSet for, and how is it different from a WeakMap?

// ---- EXPLANATION ----
// A WeakSet is like a WeakMap without values - it only tracks membership of
// objects, useful for questions like "have I already processed this
// object?" without preventing that object from being garbage-collected once
// nothing else references it. Just like WeakMap, its members must be
// objects (not primitives), and for the same garbage-collection reasons it
// has no size property and is not iterable - the live membership can change
// on its own, so the language never lets code enumerate it.

// ---- CODE ----
let temporaryToken = { id: "token-1" };
const usedTokens = new WeakSet();

usedTokens.add(temporaryToken);
console.log("has token:", usedTokens.has(temporaryToken));

try {
  usedTokens.add("plain-string-token");
} catch (primitiveValueError) {
  console.log("primitive value rejected:", primitiveValueError.message);
}

console.log("no size property:", usedTokens.size);
console.log("no iteration - WeakSet is not iterable by design");

usedTokens.delete(temporaryToken);
console.log("after delete, has token:", usedTokens.has(temporaryToken));

temporaryToken = null;
console.log("reference cleared; entry (if any) becomes eligible for garbage collection");

// ---- OUTPUT ----
// has token: true
// primitive value rejected: Invalid value used in weak set
// no size property: undefined
// no iteration - WeakSet is not iterable by design
// after delete, has token: false
// reference cleared; entry (if any) becomes eligible for garbage collection

// ---- ANSWER ----
// WeakSet tracks object membership without a value and without preventing
// garbage collection; like WeakMap it only accepts objects and offers no
// size or iteration.
