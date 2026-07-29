/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q21
   ============================================================= */

// ---- QUESTION ----
// What is partial application, and what is the difference between doing it with Function.prototype.bind and doing it with a closure?

// ---- BEKKHA (Bangla) ----
// Partial application mane kichu argument age theke fix kore ekta notun function banano.
// bind(thisValue, arg1) eta kore dey, ar closure diyeo same jinis hate kora jay.
// Parthokko: bind er first argument holo this - object method e eta jorulli, kintu
// standalone function e null dite hoy. Closure e this niye matha ghamate hoy na.
// Common bug: bind(1, 2) likhe fela jekhane 1 ke argument bhaba hoy - asole seta this.
// Aro: bind alada function dey, tai removeEventListener e bind kora reference milbe na.

// ---- CODE ----
function calculateTotalPrice(taxRate, shippingCost, basePrice) {
  return basePrice + basePrice * taxRate + shippingCost;
}

// partial application with bind - note the null for this
const priceWithStandardTax = calculateTotalPrice.bind(null, 0.1);
console.log("bind, one argument fixed:", priceWithStandardTax(50, 1000));

const priceWithTaxAndShipping = calculateTotalPrice.bind(null, 0.1, 50);
console.log("bind, two arguments fixed:", priceWithTaxAndShipping(1000));

// same partial application with a closure
function makePriceCalculator(taxRate, shippingCost) {
  return function calculateFinalPrice(basePrice) {
    return calculateTotalPrice(taxRate, shippingCost, basePrice);
  };
}
const closureCalculator = makePriceCalculator(0.1, 50);
console.log("closure version:", closureCalculator(1000));
console.log("bind and closure agree:", priceWithTaxAndShipping(2000) === closureCalculator(2000));

// bind also locks this, closure does not care about this
const shopObject = {
  shopName: "Book Bazar",
  printShopName: function (greetingWord) {
    return greetingWord + " from " + this.shopName;
  }
};
const unboundPrint = shopObject.printShopName;
const boundPrint = shopObject.printShopName.bind(shopObject, "Welcome");
console.log("bound method:", boundPrint());

try {
  console.log(unboundPrint("Hello"));
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

console.log("bind creates a NEW function reference:", shopObject.printShopName === boundPrint);

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Partial application = kichu argument age fix kora; bind ba closure duitatei hoy.
// bind er first argument this, tai standalone function e null dite hoy.
