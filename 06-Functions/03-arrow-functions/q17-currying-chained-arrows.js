/* =============================================================
   06-Functions / 03-arrow-functions / Q17
   ============================================================= */

// ---- QUESTION ----
// How do chained arrow functions make currying easy, and how do you call a curried function?

// ---- BEKKHA (Bangla) ----
// Currying mane ekta multi-argument function ke onek gulo single-argument function e bhaga.
// Arrow chain e eta ek line e lekha jay: `a => b => c => result`.
// Call korar shomoy alada alada bracket lagbe -- `fn(a)(b)(c)`, ekshathe `fn(a, b, c)` na.
// Common bug: `curried(10, 5)` likhe fela -- tokhon 2nd argument chup chap ignore hoy
// ar tumi result er bodle ekta function peye jao.

// ---- CODE ----
const applyDiscount = (discountPercent) => (taxPercent) => (basePrice) => {
  const afterDiscount = basePrice - basePrice * (discountPercent / 100);
  return afterDiscount + afterDiscount * (taxPercent / 100);
};

console.log("full chain call:", applyDiscount(10)(5)(1000));

const winterSale = applyDiscount(20);
const winterSaleWithTax = winterSale(5);
console.log("reused curried step:", winterSaleWithTax(1000));
console.log("same config, new price:", winterSaleWithTax(500));

const wrongCall = applyDiscount(10, 5);
console.log("wrong single call gives:", typeof wrongCall);

// ---- OUTPUT ----
// full chain call: 945
// reused curried step: 840
// same config, new price: 420
// wrong single call gives: function

// ---- UTTOR (short answer) ----
// Arrow chain `a => b => c => result` diye currying khub shohoj hoy.
// Call korte hobe `fn(a)(b)(c)` bhabe, ek bracket e shob argument dile function ferot ashe.
