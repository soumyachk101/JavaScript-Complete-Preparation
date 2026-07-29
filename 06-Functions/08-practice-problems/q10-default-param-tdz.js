/* =============================================================
   06-Functions / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// One default parameter reads an earlier parameter and another default reads a
// parameter declared after it. What does each call print, and why does one throw?

// ---- BEKKHA (Bangla) ----
// Default parameter gulo bam theke dan dike ek ek kore evaluate hoy, ar tara
// nijeder ekta chotto scope e thake.
// Tai age er parameter use kora safe, kintu pore declare kora parameter use
// korle TDZ hit kore ReferenceError ashe.
// Common bug: `function f(tax = price * 0.1, price = 100)` -- dekhe thik mone
// hoy, kintu call korlei "Cannot access before initialization" error.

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

// ---- UTTOR (short answer) ----
// Default parameter bam theke dan e evaluate hoy, tai sudhu age er parameter use kora jay.
// Pore declare kora parameter dhorle TDZ ReferenceError.
