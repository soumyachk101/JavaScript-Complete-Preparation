/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q11
   ============================================================= */

// ---- QUESTION ----
// What does "use strict" do, and where is strict mode already on by default?

// ---- EXPLANATION ----
// Strict mode turns silent sloppiness into real errors: assigning to an
// undeclared variable, duplicate parameter names, writing to a frozen object.
// You rarely have to type it any more, because ES modules (type="module",
// .mjs, import/export files) and the bodies of classes are always strict.
// Plain <script> tags and CommonJS files are not, so the directive still helps
// there.

// ---- CODE ----
function sloppyStyle() {
  // no directive here, so this file's default applies
  return "runs in the file's default mode";
}

function strictStyle() {
  "use strict";
  try {
    undeclaredTotal = 100;          // never declared
  } catch (error) {
    return "strict mode blocked it: " + error.constructor.name;
  }
  return "no error";
}

console.log(sloppyStyle());
console.log(strictStyle());

// ---- OUTPUT ----
// runs in the file's default mode
// strict mode blocked it: ReferenceError

// ---- ANSWER ----
// It makes silent mistakes throw errors; ES modules and class bodies are
// strict automatically.
