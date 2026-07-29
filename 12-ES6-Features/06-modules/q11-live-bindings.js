/* =============================================================
   12-ES6-Features / 06-modules / Q11
   ============================================================= */

// ---- QUESTION ----
// If a module changes an exported variable later, does the importer see the new value?

// ---- EXPLANATION ----
// Yes. An import is a live binding, not a copied value: it points at the
// exporting module's variable, so reading it again shows the current value.
// This differs from CommonJS, where "const { count } = require(...)" copies the
// number once and never updates.
// Trap: the live binding only updates when the owning module reassigns it. If
// you destructure the import into your own const, you are back to a snapshot.

// ---- CODE ----
// counter.mjs exports "let clickCount" and a function that increments it.

(async function main() {
  const counterModule = await import("./counter.mjs");

  console.log("start ->", counterModule.clickCount);

  counterModule.incrementClickCount();
  counterModule.incrementClickCount();

  console.log("after two increments ->", counterModule.clickCount);

  // A local copy is a snapshot, not a live binding.
  const { clickCount: snapshot } = counterModule;
  counterModule.incrementClickCount();
  console.log("live binding ->", counterModule.clickCount);
  console.log("copied snapshot ->", snapshot);
})();

// ---- OUTPUT ----
// start -> 0
// after two increments -> 2
// live binding -> 3
// copied snapshot -> 2

// ---- ANSWER ----
// Imports are live bindings that always show the exporter's current value, but
// copying one into a local variable freezes it at that moment.
