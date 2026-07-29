/* =============================================================
   12-ES6-Features / 06-modules / Q06
   ============================================================= */

// ---- QUESTION ----
// What does a namespace import ("import * as name") give you?

// ---- EXPLANATION ----
// A namespace import collects every export of a module into one frozen object,
// so you call mathUtils.addNumbers() instead of listing each name.
// It is useful when a module has many exports or when a prefix makes the call
// site clearer about where a helper came from.
// Trap: the namespace object is not a normal object - it is sealed, its keys are
// sorted, and bundlers cannot tree-shake it as aggressively as named imports.

// ---- CODE ----
// Static form: import * as mathUtils from "./math-utils.mjs";

(async function main() {
  const mathUtils = await import("./math-utils.mjs");

  console.log("keys ->", Object.keys(mathUtils).join(", "));
  console.log("mathUtils.addNumbers(3, 4) ->", mathUtils.addNumbers(3, 4));
  console.log("mathUtils.PI_APPROX ->", mathUtils.PI_APPROX);

  console.log("is it sealed? ->", Object.isSealed(mathUtils));
  console.log("Symbol.toStringTag ->", mathUtils[Symbol.toStringTag]);

  // Named imports stay useful when you only want one or two things.
  const { multiplyNumbers } = mathUtils;
  console.log("multiplyNumbers(3, 4) ->", multiplyNumbers(3, 4));
})();

// ---- OUTPUT ----
// keys -> PI_APPROX, addNumbers, multiplyNumbers
// mathUtils.addNumbers(3, 4) -> 7
// mathUtils.PI_APPROX -> 3.14
// is it sealed? -> true
// Symbol.toStringTag -> Module
// multiplyNumbers(3, 4) -> 12

// ---- ANSWER ----
// "import * as name" builds one sealed namespace object holding all exports,
// handy for many exports but less friendly to tree shaking.
