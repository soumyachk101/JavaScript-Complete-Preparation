/* =============================================================
   12-ES6-Features / 06-modules / Q13
   ============================================================= */

// ---- QUESTION ----
// What does the dynamic import() expression return, and how do you use it?

// ---- EXPLANATION ----
// import() is an expression, not a statement: it takes a specifier at run time
// and returns a Promise that resolves to the module namespace object.
// It was added because static imports are hoisted and unconditional, while real
// apps sometimes need to decide at run time whether a module is needed at all.
// Trap: it is asynchronous, so the module is not available on the next line -
// you must await it or chain .then(), and a bad path rejects rather than throws.

// ---- CODE ----
(async function main() {
  const importPromise = import("./math-utils.mjs");
  console.log("import() gives back a", importPromise.constructor.name);

  const mathUtils = await importPromise;
  console.log("resolved to a namespace ->", Object.keys(mathUtils).join(", "));

  // .then() works just as well when you are not inside an async function.
  await import("./square.mjs").then(function (squareModule) {
    console.log("via .then ->", squareModule.squareArea(6));
  });

  // A missing file rejects the promise instead of crashing the parse step.
  try {
    await import("./this-file-does-not-exist.mjs");
  } catch (error) {
    console.log("missing module ->", error.code);
  }
})();

// ---- OUTPUT ----
// import() gives back a Promise
// resolved to a namespace -> PI_APPROX, addNumbers, multiplyNumbers
// via .then -> 36
// missing module -> ERR_MODULE_NOT_FOUND

// ---- ANSWER ----
// import() returns a Promise for the module namespace, so you await it (or use
// .then) and can catch a failed load like any other rejection.
