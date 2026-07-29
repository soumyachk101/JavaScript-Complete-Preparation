/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you check that a string input is really empty, including one that is
// only spaces?

// ---- EXPLANATION ----
// "" is falsy, but "   " is a non-empty string and therefore truthy - so a
// plain `if (!value)` lets whitespace-only input straight through.
// Call .trim() first: !value.trim() is false only when the string has real
// content.

// ---- CODE ----
const testInputs = ["", "   ", "Soumya", "\t\n"];

for (const currentInput of testInputs) {
  console.log(
    JSON.stringify(currentInput).padEnd(10),
    "| falsy?", String(!currentInput).padEnd(5),
    "| blank after trim?", !currentInput.trim()
  );
}

function validateName(rawName) {
  if (!rawName.trim()) return "name is required";
  return "accepted: " + rawName.trim();
}

console.log(validateName("   "));
console.log(validateName("  Soumya  "));

// ---- OUTPUT ----
// ""         | falsy? true  | blank after trim? true
// "   "      | falsy? false | blank after trim? true
// "Soumya"   | falsy? false | blank after trim? false
// "\t\n"     | falsy? false | blank after trim? true
// name is required
// accepted: Soumya

// ---- ANSWER ----
// Use !value.trim() - a whitespace-only string is truthy and passes a plain
// falsy check.
