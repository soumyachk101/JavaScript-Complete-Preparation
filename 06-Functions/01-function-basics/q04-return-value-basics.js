/* =============================================================
   06-Functions / 01-function-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the return statement actually give back to the caller?

// ---- BEKKHA (Bangla) ----
// return function-er kaaj sesh kore ekta value caller-ke ferot dey.
// Sei value-take variable-e rakha jay, abar onno function-e pathano jay.
// Onek beginner console.log-ke return bhabe - kintu log shudhu screen-e dekhay,
// value ferot dey na. Tai log kora function-er result undefined hoy.

// ---- CODE ----
function calculateDiscount(originalPrice, discountPercent) {
  return originalPrice - (originalPrice * discountPercent) / 100;
}

function printDiscount(originalPrice, discountPercent) {
  console.log("shudhu print kora hocche:", originalPrice - (originalPrice * discountPercent) / 100);
}

const finalPrice = calculateDiscount(1000, 20);
console.log("return theke pawa value ->", finalPrice);

const printedResult = printDiscount(1000, 20);
console.log("print korar function-er result ->", printedResult);

// ---- OUTPUT ----
// return theke pawa value -> 800
// shudhu print kora hocche: 800
// print korar function-er result -> undefined

// ---- UTTOR (short answer) ----
// return value ferot dey, console.log shudhu dekhay. Duto ek jinis noy.
