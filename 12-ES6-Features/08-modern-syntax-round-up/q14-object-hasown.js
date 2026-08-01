/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q14
   ============================================================= */

// ---- QUESTION ----
// How does `Object.hasOwn(obj, key)` compare to the older
// `obj.hasOwnProperty(key)`, and why is `Object.hasOwn` safer?

// ---- EXPLANATION ----
// Both check whether `key` is an own property (not inherited) of `obj`, and
// give the same answer for normal objects. The difference shows up with
// objects created via `Object.create(null)`: these have NO prototype at
// all, so they don't inherit `hasOwnProperty` from `Object.prototype` -
// calling `.hasOwnProperty()` on them throws a TypeError. `Object.hasOwn()`
// is a static method, not inherited from the object itself, so it works
// safely on any object regardless of its prototype chain.

// ---- CODE ----
const normalObject = { greeting: "hi" };
console.log(
  "normal object, hasOwnProperty ->",
  normalObject.hasOwnProperty("greeting")
);
console.log(
  "normal object, Object.hasOwn  ->",
  Object.hasOwn(normalObject, "greeting")
);

const prototypelessObject = Object.create(null);
prototypelessObject.greeting = "hi";

console.log(
  "prototypeless object, Object.hasOwn ->",
  Object.hasOwn(prototypelessObject, "greeting")
);

try {
  prototypelessObject.hasOwnProperty("greeting");
} catch (error) {
  console.log("prototypeless object, hasOwnProperty throws:", error.message);
}

// ---- OUTPUT ----
// normal object, hasOwnProperty -> true
// normal object, Object.hasOwn  -> true
// prototypeless object, Object.hasOwn -> true
// prototypeless object, hasOwnProperty throws: prototypelessObject.hasOwnProperty is not a function

// ---- ANSWER ----
// Both agree on normal objects, but `Object.hasOwn()` also works safely on
// prototype-less objects where `.hasOwnProperty()` does not exist and throws.
