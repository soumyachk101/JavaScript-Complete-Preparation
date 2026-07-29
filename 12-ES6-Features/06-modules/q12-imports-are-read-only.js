/* =============================================================
   12-ES6-Features / 06-modules / Q12
   ============================================================= */

// ---- QUESTION ----
// Can the importing file reassign a value it imported from another module?

// ---- EXPLANATION ----
// No. Imported bindings are read-only for the importer - only the module that
// declared a value may change it. The namespace object is sealed as well, so
// you cannot add or delete properties on it either.
// The rule exists so a module stays the single owner of its own state and no
// consumer can silently monkey-patch it.
// Trap: read-only applies to the binding, not to the object it points at.

// ---- CODE ----
(async function main() {
  const counterModule = await import("./counter.mjs");

  function tryToReassign() {
    "use strict";
    counterModule.clickCount = 999;
  }

  try {
    tryToReassign();
  } catch (error) {
    console.log("assigning to an import ->", error.constructor.name);
  }

  console.log("value is untouched ->", counterModule.clickCount);
  console.log("the module itself can change it:");
  counterModule.incrementClickCount();
  console.log("after incrementClickCount() ->", counterModule.clickCount);

  // But an exported object is still mutable from the outside.
  const { appSettings } = await import("./app-settings.mjs");
  appSettings.theme = "light";
  console.log("mutated exported object ->", appSettings.theme);
})();

// ---- OUTPUT ----
// assigning to an import -> TypeError
// value is untouched -> 0
// the module itself can change it:
// after incrementClickCount() -> 1
// mutated exported object -> light

// ---- ANSWER ----
// Imported bindings are read-only and the namespace is sealed, but the contents
// of an exported object can still be mutated.
