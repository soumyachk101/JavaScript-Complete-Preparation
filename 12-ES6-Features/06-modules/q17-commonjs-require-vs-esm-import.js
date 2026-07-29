/* =============================================================
   12-ES6-Features / 06-modules / Q17
   ============================================================= */

// ---- QUESTION ----
// What are the real differences between CommonJS require() and ESM import?

// ---- EXPLANATION ----
// require() is a function that runs synchronously at call time and returns a
// plain object copy of module.exports; import is static syntax, resolved before
// execution, giving live read-only bindings and an asynchronous graph.
// CommonJS was Node's own invention; ESM is the standard the language settled on
// and the only form browsers understand natively.
// Trap: require() gives a snapshot, so destructuring a counter freezes it, and
// only import can be statically analysed for tree shaking.

// ---- CODE ----
const legacyMath = require("./legacy-math.cjs");

console.log("require() returned right away, type ->", typeof legacyMath);
console.log("moduleSystem ->", legacyMath.moduleSystem);
console.log("subtractNumbers(9, 4) ->", legacyMath.subtractNumbers(9, 4));

// A destructured value from require() is a copy, taken once.
const { getCallCount: snapshotOfCounterFn } = legacyMath;
legacyMath.subtractNumbers(1, 1);
console.log("call count via the object ->", legacyMath.getCallCount());
console.log("call count via the copy ->", snapshotOfCounterFn());

(async function main() {
  const esmMath = await import("./math-utils.mjs");
  console.log("import() is async and returns a sealed namespace ->",
    Object.isSealed(esmMath));
  console.log("esmMath.addNumbers(9, 4) ->", esmMath.addNumbers(9, 4));
})();

// ---- OUTPUT ----
// require() returned right away, type -> object
// moduleSystem -> CommonJS
// subtractNumbers(9, 4) -> 5
// call count via the object -> 2
// call count via the copy -> 2
// import() is async and returns a sealed namespace -> true
// esmMath.addNumbers(9, 4) -> 13

// ---- ANSWER ----
// require() is a synchronous function returning a copied exports object; import
// is static, asynchronous and gives live, read-only, analysable bindings.
