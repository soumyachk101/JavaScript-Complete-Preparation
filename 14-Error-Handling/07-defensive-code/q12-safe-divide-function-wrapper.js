/* =============================================================
   14-Error-Handling / 07-defensive-code / Q12
   ============================================================= */

// ---- QUESTION ----
// Instead of repeating the "is the divisor zero" check at every call site,
// how do you build one reusable `safeDivide` helper that every division goes
// through?

// ---- EXPLANATION ----
// A single `safeDivide(numerator, denominator)` function centralises the
// guard so every call site gets the same protection automatically, instead of
// trusting every future author to remember to check.
// It can also validate that both arguments are actually numbers first, so a
// caller gets one clear error instead of a confusing NaN three steps later.
// The trap: forgetting to also guard `Number.isNaN` on the inputs themselves -
// `safeDivide(NaN, 2)` would still silently return `NaN` without a check for
// that too.

// ---- CODE ----
function safeDivide(numerator, denominator) {
  if (typeof numerator !== "number" || typeof denominator !== "number") {
    throw new TypeError("safeDivide: both arguments must be numbers");
  }
  if (denominator === 0) {
    throw new Error("safeDivide: cannot divide by zero");
  }
  return numerator / denominator;
}

console.log("10 / 2 =", safeDivide(10, 2));

for (const [numerator, denominator] of [[10, 0], ["10", 2]]) {
  try {
    safeDivide(numerator, denominator);
  } catch (error) {
    console.log(`rejected (${error.constructor.name}):`, error.message);
  }
}

// ---- OUTPUT ----
// 10 / 2 = 5
// rejected (Error): safeDivide: cannot divide by zero
// rejected (TypeError): safeDivide: both arguments must be numbers

// ---- ANSWER ----
// Centralise the zero-divisor (and type) check in one safeDivide helper so
// every call site is protected without repeating the guard everywhere.
