/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q20  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Write a normaliseInput() function that trims a value, treats a
// whitespace-only string as missing, keeps 0 and false as real values, and
// reports what it decided.

// ---- EXPLANATION ----
// This puts three lessons together: trim before testing text, use != null so
// that 0 and false survive, and never rely on plain truthiness for validation.
// Handling the order correctly is the whole exercise - check for missing
// first, then for blank text, then accept.

// ---- CODE ----
function normaliseInput(rawValue) {
  if (rawValue == null) return "missing";

  if (typeof rawValue === "string") {
    const trimmed = rawValue.trim();
    return trimmed === "" ? "blank" : "text: " + trimmed;
  }

  return "value: " + rawValue;
}

const testInputs = ["  Soumya  ", "   ", "", null, undefined, 0, false, 42];

for (const currentInput of testInputs) {
  const label = String(JSON.stringify(currentInput));
  console.log(label.padEnd(12), "->", normaliseInput(currentInput));
}

// ---- OUTPUT ----
// "  Soumya  " -> text: Soumya
// "   "        -> blank
// ""           -> blank
// null         -> missing
// undefined    -> missing
// 0            -> value: 0
// false        -> value: false
// 42           -> value: 42

// ---- ANSWER ----
// Check null/undefined first, then trim strings to catch blanks, and let 0 and
// false through as genuine values.
