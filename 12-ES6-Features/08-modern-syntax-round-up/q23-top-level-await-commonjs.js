/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q23
   ============================================================= */

// ---- QUESTION ----
// Why can't a plain `.js` file in this course use a bare top-level `await`
// outside any function, and what is the correct CommonJS-safe pattern to
// still run awaited code?

// ---- EXPLANATION ----
// `await` outside an `async` function is a SyntaxError in a CommonJS
// module (which is what a plain `.js` file run with `node file.js` is,
// unless the project sets `"type": "module"` or uses a `.mjs` extension).
// True top-level await is an ES module feature. Every file in this course
// is CommonJS, so `await` must always be inside an `async` function. The
// standard workaround is wrapping the awaited code in an immediately
// invoked `async` function expression (an "async IIFE"), which every other
// file in this round-up already does for its Promise examples.

// ---- CODE ----
// The following line, if uncommented at the top level of this CommonJS
// file, would be a SyntaxError and would prevent the whole file from
// running: `const value = await Promise.resolve(42);`

// Correct CommonJS-safe pattern: wrap it in an async IIFE.
(async () => {
  const resolvedValue = await Promise.resolve(42);
  console.log("value awaited inside async IIFE ->", resolvedValue);

  const secondValue = await new Promise((resolve) =>
    setTimeout(() => resolve("done after timer"), 10)
  );
  console.log("second awaited value ->", secondValue);
})();

console.log("this line logs first, before the IIFE's await resolves");

// ---- OUTPUT ----
// this line logs first, before the IIFE's await resolves
// value awaited inside async IIFE -> 42
// second awaited value -> done after timer

// ---- ANSWER ----
// Bare top-level `await` is a SyntaxError in CommonJS; wrap the awaited
// code in an `async` IIFE, e.g. `(async () => { await ...; })();`, to run it safely.
