/* =============================================================
   12-ES6-Features / 06-modules / Q02
   ============================================================= */

// ---- QUESTION ----
// How do named exports work, and how many of them can one module have?

// ---- EXPLANATION ----
// A named export publishes a binding under its own name: "export const PI_APPROX"
// or "export function addNumbers()". A module can have any number of them.
// Named exports were designed so tools can see at build time exactly which
// names a file offers, which is what makes tree shaking possible.
// Trap: the importing side must spell the name exactly - there is no fuzzy
// match, and a wrong name is undefined (or a hard error in the static form).

// ---- CODE ----
// math-utils.mjs contains:
//   export const PI_APPROX = 3.14;
//   export function addNumbers(a, b) { ... }
//   export function multiplyNumbers(a, b) { ... }

(async function main() {
  const { addNumbers, multiplyNumbers, PI_APPROX } = await import("./math-utils.mjs");

  console.log("PI_APPROX ->", PI_APPROX);
  console.log("addNumbers(10, 7) ->", addNumbers(10, 7));
  console.log("multiplyNumbers(10, 7) ->", multiplyNumbers(10, 7));

  const moduleNamespace = await import("./math-utils.mjs");
  console.log("every exported name ->", Object.keys(moduleNamespace).sort().join(", "));
  console.log("a misspelled name ->", moduleNamespace.addNumber);
})();

// ---- OUTPUT ----
// PI_APPROX -> 3.14
// addNumbers(10, 7) -> 17
// multiplyNumbers(10, 7) -> 70
// every exported name -> PI_APPROX, addNumbers, multiplyNumbers
// a misspelled name -> undefined

// ---- ANSWER ----
// Named exports publish values under their own names and a module may have as
// many as it likes; the importer must use exactly the same spelling.
