/* =============================================================
   12-ES6-Features / 06-modules / Q01
   ============================================================= */

// ---- QUESTION ----
// What is an ES module, and how do you load one from another file?

// ---- EXPLANATION ----
// A module is a single file that keeps its variables private and publishes only
// what it marks with export. Before modules, every script shared one global
// scope and load order was fragile, so ES2015 added a real file-level scope.
// The static form is "import { addNumbers } from './math-utils.mjs'"; this
// course file is a plain script, so it uses dynamic import() instead.
// Trap: a bare "./math-utils" without the extension fails in Node ESM.

// ---- CODE ----
// Static form, only legal inside a module (.mjs or "type": "module"):
//   import { addNumbers, PI_APPROX } from "./math-utils.mjs";

(async function main() {
  const mathUtils = await import("./math-utils.mjs");

  console.log("addNumbers(2, 3) ->", mathUtils.addNumbers(2, 3));
  console.log("multiplyNumbers(4, 5) ->", mathUtils.multiplyNumbers(4, 5));
  console.log("PI_APPROX ->", mathUtils.PI_APPROX);

  // Only exported names are visible; private module internals never leak.
  console.log("published names ->", Object.keys(mathUtils));
})();

// ---- OUTPUT ----
// addNumbers(2, 3) -> 5
// multiplyNumbers(4, 5) -> 20
// PI_APPROX -> 3.14
// published names -> [ 'PI_APPROX', 'addNumbers', 'multiplyNumbers' ]

// ---- ANSWER ----
// A module is a file with its own scope that shares values through export, and
// another file reads them with import (or dynamic import() from a script).
