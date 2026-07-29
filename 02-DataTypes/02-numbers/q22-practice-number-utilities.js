/* =============================================================
   02-DataTypes / 02-numbers / Q22  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Build three small utilities: clamp a number into a range, calculate a
// percentage safely, and format an amount as Indian currency.

// ---- EXPLANATION ----
// clamp uses Math.min and Math.max together - a one-liner that prevents a
// slider or a score from leaving its range.
// The percentage helper must guard against a zero total, otherwise it returns
// NaN or Infinity and that value spreads through the report.
// The formatter converts only at the end, because toLocaleString returns a
// string.

// ---- CODE ----
function clamp(value, minimumValue, maximumValue) {
  return Math.min(Math.max(value, minimumValue), maximumValue);
}

function percentageOf(part, total) {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

function formatRupees(amount) {
  return amount.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

console.log("clamp(150, 0, 100):", clamp(150, 0, 100));
console.log("clamp(-20, 0, 100):", clamp(-20, 0, 100));
console.log("clamp(42, 0, 100) :", clamp(42, 0, 100));

console.log("percentageOf(45, 60):", percentageOf(45, 60) + "%");
console.log("percentageOf(5, 0)  :", percentageOf(5, 0) + "%");

console.log("formatRupees(1234567.5):", formatRupees(1234567.5));

// ---- OUTPUT ----
// clamp(150, 0, 100): 100
// clamp(-20, 0, 100): 0
// clamp(42, 0, 100) : 42
// percentageOf(45, 60): 75%
// percentageOf(5, 0)  : 0%
// formatRupees(1234567.5): ₹12,34,567.50

// ---- ANSWER ----
// clamp with Math.min/Math.max, guard division by zero in the percentage, and
// use toLocaleString last for display.
