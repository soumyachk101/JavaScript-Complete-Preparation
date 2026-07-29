/* =============================================================
   06-Functions / 03-arrow-functions / Q17
   ============================================================= */

// ---- QUESTION ----
// How do chained arrow functions make currying easy, and how do you call a curried function?

// ---- EXPLANATION ----
// Currying means splitting a multi-argument function into several single-argument functions.
// With an arrow chain, this can be written in one line: `a => b => c => result`.
// At call time, separate parentheses are needed -- `fn(a)(b)(c)`, not `fn(a, b, c)` together.
// Common bug: writing `curried(10, 5)` -- then the 2nd argument is silently
// ignored and you get a function back instead of the result.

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

// ---- ANSWER ----
// Currying becomes very easy with an arrow chain `a => b => c => result`.
// It must be called as `fn(a)(b)(c)`, giving all arguments in one bracket returns a function instead.
