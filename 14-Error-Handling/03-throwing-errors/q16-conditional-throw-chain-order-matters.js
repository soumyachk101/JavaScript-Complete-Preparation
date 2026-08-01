/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you validate several related rules that must ALL hold, when some
// checks only make sense after an earlier one already passed?

// ---- EXPLANATION ----
// Chain the throws in an order where each check can safely assume the ones
// before it already succeeded - typically: existence, then type, then shape,
// then business rules.
// This avoids a crash inside the validation itself: checking `value.length`
// before confirming `value` is a string would throw a confusing TypeError
// instead of your intended, readable validation error.
// The trap: reordering the checks can turn a clear validation error into an
// unrelated crash, so the sequence is not just style, it is correctness.

// ---- CODE ----
function validateDiscountCode(code) {
  if (code === undefined || code === null) {
    throw new Error("validateDiscountCode: code is required");
  }
  if (typeof code !== "string") {
    // safe to check type before using string-only operations below
    throw new TypeError("validateDiscountCode: code must be a string");
  }
  if (code.length === 0) {
    // safe now: we already know code is a string, so .length exists
    throw new Error("validateDiscountCode: code cannot be empty");
  }
  if (!/^[A-Z0-9]+$/.test(code)) {
    throw new Error("validateDiscountCode: code must be uppercase letters and digits only");
  }
  return `code accepted: ${code}`;
}

for (const candidate of [undefined, 42, "", "save-10", "SAVE10"]) {
  try {
    console.log(validateDiscountCode(candidate));
  } catch (error) {
    console.log(`rejected (${error.constructor.name}):`, error.message);
  }
}

// ---- OUTPUT ----
// rejected (Error): validateDiscountCode: code is required
// rejected (TypeError): validateDiscountCode: code must be a string
// rejected (Error): validateDiscountCode: code cannot be empty
// rejected (Error): validateDiscountCode: code must be uppercase letters and digits only
// code accepted: SAVE10

// ---- ANSWER ----
// Order the checks from existence to type to shape to business rule, so each
// later check can safely rely on the ones before it having already passed.
