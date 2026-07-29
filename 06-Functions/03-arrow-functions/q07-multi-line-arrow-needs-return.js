/* =============================================================
   06-Functions / 03-arrow-functions / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does a multi-line arrow function need an explicit return statement?

// ---- EXPLANATION ----
// To span multiple lines, braces are needed, and braces mean a block body.
// In a block body, JavaScript doesn't return any value on its own.
// So after doing the calculation, `return finalValue;` must be written.
// Common bug: storing the result in a variable somewhere but missing the
// return line -- the caller gets undefined and later a "cannot read property
// of undefined" error appears.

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

// ---- ANSWER ----
// Braces mean a block body, so a multi-line arrow must have an explicit `return`.
// Missing the return just gives the caller undefined.
