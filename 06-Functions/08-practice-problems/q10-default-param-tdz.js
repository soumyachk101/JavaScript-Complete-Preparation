/* =============================================================
   06-Functions / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// One default parameter reads an earlier parameter and another default reads a
// parameter declared after it. What does each call print, and why does one throw?

// ---- EXPLANATION ----
// Default parameters are evaluated one by one, left to right, and each has its own small scope.
// So using an earlier parameter is safe, but using a parameter declared later
// hits the TDZ and gives a ReferenceError.
// Common bug: `function f(tax = price * 0.1, price = 100)` -- looks fine at a
// glance, but calling it throws "Cannot access before initialization".

// ---- CODE ----
function buildLabel(productName, displayLabel = productName.toUpperCase()) {
  return displayLabel + " (" + productName + ")";
}

console.log(buildLabel("laptop"));
console.log(buildLabel("laptop", "Gaming Laptop"));

function brokenOrder(taxAmount = basePrice * 0.1, basePrice = 100) {
  return taxAmount + basePrice;
}

try {
  console.log(brokenOrder());
} catch (error) {
  console.log("caught:", error.message);
}

console.log("brokenOrder(5) ->", brokenOrder(5));

// ---- OUTPUT ----
// LAPTOP (laptop)
// Gaming Laptop (laptop)
// caught: Cannot access 'basePrice' before initialization
// brokenOrder(5) -> 105

// ---- ANSWER ----
// Default parameters are evaluated left to right, so only an earlier parameter can be used.
// Referencing a parameter declared later triggers a TDZ ReferenceError.
