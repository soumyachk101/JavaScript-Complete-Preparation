/* =============================================================
   08-Strings / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Write a function that formats a number as US currency with thousands
// separators and exactly two decimal places, showing both a manual regex
// version and the built-in toLocaleString version.

// ---- EXPLANATION ----
// Manual route: toFixed(2) forces two decimals and returns a string, split it
// on the dot, then insert commas into the whole part with a lookahead regex
// that finds every position followed by groups of three digits.
// The \B in /\B(?=(\d{3})+(?!\d))/g stops a comma being placed at the very
// start of the number.
// Trap: toFixed(2) on a negative number keeps the minus sign inside the whole
// part, so format the absolute value and re-attach the sign yourself.
// In real code use toLocaleString — it handles locales, currencies and
// rounding for free, and the manual version is only here to show the mechanics.

// ---- CODE ----
function formatCurrency(amountNumber) {
  const isNegative = amountNumber < 0;
  const fixedDecimals = Math.abs(amountNumber).toFixed(2);
  const [wholePart, decimalPart] = fixedDecimals.split(".");
  const groupedWhole = wholePart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const manualResult = (isNegative ? "-$" : "$") + groupedWhole + "." + decimalPart;
  const builtInResult = amountNumber.toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
  return "manual=" + manualResult + " | toLocaleString=" + builtInResult;
}

console.log("Test 1:", formatCurrency(1234567.891));
console.log("Test 2:", formatCurrency(45.5));
console.log("Test 3:", formatCurrency(-9876.5));

// ---- OUTPUT ----
// Test 1: manual=$1,234,567.89 | toLocaleString=$1,234,567.89
// Test 2: manual=$45.50 | toLocaleString=$45.50
// Test 3: manual=-$9,876.50 | toLocaleString=-$9,876.50

// ---- ANSWER ----
// toFixed(2) plus a lookahead regex explains how grouping works, but
// toLocaleString("en-US", { style: "currency", currency: "USD" }) is the answer to ship.
