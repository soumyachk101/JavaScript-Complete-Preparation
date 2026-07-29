/* =============================================================
   09-Objects / 03-object-static-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// Which check should you use for a property: hasOwn, in, or Object.keys().includes()?

// ---- EXPLANATION ----
// Object.hasOwn - only own properties, whether enumerable or not. This is the default choice.
// in - own + inherited, so it's useful for checking a method (like "toString").
// Object.keys().includes() - only own ENUMERABLE keys, and it's O(n), slower.
// A non-enumerable property won't show up in keys(), but hasOwn will still find it.

// ---- CODE ----
const dataHolder = { visibleKey: 1 };
Object.defineProperty(dataHolder, "hiddenKey", { value: 2, enumerable: false });
const childHolder = Object.create(dataHolder);
childHolder.ownChildKey = 3;

console.log("hasOwn hiddenKey =", Object.hasOwn(dataHolder, "hiddenKey"));
console.log("keys().includes hiddenKey =", Object.keys(dataHolder).includes("hiddenKey"));
console.log("child hasOwn visibleKey =", Object.hasOwn(childHolder, "visibleKey"));
console.log("child 'visibleKey' in =", "visibleKey" in childHolder);

// ---- OUTPUT ----
// hasOwn hiddenKey = true
// keys().includes hiddenKey = false
// child hasOwn visibleKey = false
// child 'visibleKey' in = true

// ---- ANSWER ----
// By default use Object.hasOwn; for inherited too, use in; keys().includes only catches enumerable keys.
