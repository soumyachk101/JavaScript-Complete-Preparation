/* =============================================================
   06-Functions / 03-arrow-functions / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does a multi-line arrow function need an explicit return statement?

// ---- BEKKHA (Bangla) ----
// Multi-line kaj korte hole braces lagbe, ar braces mane block body.
// Block body te JavaScript nijer theke kono value return kore na.
// Tai calculation er por `return finalValue;` likhtei hobe.
// Common bug: majhe kono variable e result rakha holo kintu return line ta miss --
// caller undefined pay ar pore "cannot read property of undefined" error ashe.

// ---- CODE ----
const brokenInvoice = (basePrice, taxRate) => {
  const taxAmount = basePrice * (taxRate / 100);
  const finalPrice = basePrice + taxAmount;
  console.log("  inside brokenInvoice, finalPrice =", finalPrice);
};

const fixedInvoice = (basePrice, taxRate) => {
  const taxAmount = basePrice * (taxRate / 100);
  const finalPrice = basePrice + taxAmount;
  return finalPrice;
};

console.log("broken result:", brokenInvoice(200, 10));
console.log("fixed result:", fixedInvoice(200, 10));

// ---- OUTPUT ----
//   inside brokenInvoice, finalPrice = 220
// broken result: undefined
// fixed result: 220

// ---- UTTOR (short answer) ----
// Braces mane block body, tai multi-line arrow e `return` likhtei hobe.
// Return miss korle caller shudhu undefined pay.
