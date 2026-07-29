/* =============================================================
   12-ES6-Features / 06-modules / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you rename a value while importing or exporting it?

// ---- EXPLANATION ----
// The keyword "as" renames a binding: "import { addNumbers as sum }" on the way
// in, "export { total as grandTotal }" on the way out.
// It exists so two modules that both export "format" can live in one file, and
// so a vague published name can be made clearer locally.
// Trap: renaming changes only your local label, never the module's real export
// name, so other importers still have to ask for the original spelling.

// ---- CODE ----
// Static form: import { addNumbers as sum, PI_APPROX as pi } from "./math-utils.mjs";

(async function main() {
  const { addNumbers: sum, multiplyNumbers: product, PI_APPROX: pi } =
    await import("./math-utils.mjs");

  console.log("sum(8, 9) ->", sum(8, 9));
  console.log("product(8, 9) ->", product(8, 9));
  console.log("pi ->", pi);

  // The module itself is unchanged - the original names are still the real ones.
  const mathUtils = await import("./math-utils.mjs");
  console.log("real export names ->", Object.keys(mathUtils).sort().join(", "));
  console.log("mathUtils.sum ->", mathUtils.sum);
})();

// ---- OUTPUT ----
// sum(8, 9) -> 17
// product(8, 9) -> 72
// pi -> 3.14
// real export names -> PI_APPROX, addNumbers, multiplyNumbers
// mathUtils.sum -> undefined

// ---- ANSWER ----
// Use "as" to rename an import or export; the new name is local only and the
// module keeps publishing under its original name.
