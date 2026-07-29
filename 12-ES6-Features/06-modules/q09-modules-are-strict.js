/* =============================================================
   12-ES6-Features / 06-modules / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does code behave differently inside a module even without "use strict"?

// ---- EXPLANATION ----
// Every ES module runs in strict mode automatically - the directive is implied
// and cannot be turned off. Strict mode was made the default because modules
// were a fresh start, so old sloppy behaviour could be dropped safely.
// The visible effects: assigning to an undeclared name throws instead of
// creating a global, and top-level "this" is undefined instead of an object.
// Trap: old sloppy code can start throwing once it is moved into a module.

// ---- CODE ----
(async function main() {
  // Sloppy behaviour in this plain script: no declaration, no error.
  sloppyTotal = 42;
  console.log("script created a global ->", globalThis.sloppyTotal);

  const strictModule = await import("./strict-module.mjs");

  console.log("module top-level this ->", strictModule.thisAtModuleTopLevel);

  try {
    strictModule.assignToUndeclaredVariable();
  } catch (error) {
    console.log("same assignment in a module ->", error.constructor.name);
    console.log("message ->", error.message);
  }
})();

// ---- OUTPUT ----
// script created a global -> 42
// module top-level this -> undefined
// same assignment in a module -> ReferenceError
// message -> undeclaredTotal is not defined

// ---- ANSWER ----
// Modules are always strict, so undeclared assignments throw ReferenceError and
// top-level "this" is undefined rather than the global object.
