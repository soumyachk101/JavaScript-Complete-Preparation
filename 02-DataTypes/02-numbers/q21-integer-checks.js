/* =============================================================
   02-DataTypes / 02-numbers / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you validate that user input is a whole positive number?

// ---- EXPLANATION ----
// Three checks in order: convert with Number(), reject anything that is not
// finite, then reject non-integers and negatives.
// Watch the empty string - Number("") is 0, which passes a naive "is it a
// number" test and silently becomes a valid quantity of zero.

// ---- CODE ----
function validateQuantity(rawInput) {
  if (String(rawInput).trim() === "") return "empty input";

  const parsedValue = Number(rawInput);
  if (!Number.isFinite(parsedValue)) return "not a number";
  if (!Number.isInteger(parsedValue)) return "must be a whole number";
  if (parsedValue <= 0) return "must be positive";

  return "valid: " + parsedValue;
}

const testInputs = ["5", "5.5", "-3", "abc", "", "  7  ", "0"];
for (const currentInput of testInputs) {
  console.log(JSON.stringify(currentInput).padEnd(9), "->", validateQuantity(currentInput));
}

// ---- OUTPUT ----
// "5"       -> valid: 5
// "5.5"     -> must be a whole number
// "-3"      -> must be positive
// "abc"     -> not a number
// ""        -> empty input
// "  7  "   -> valid: 7
// "0"       -> must be positive

// ---- ANSWER ----
// Reject empty input first, then use Number.isFinite, Number.isInteger and a
// positivity check.
