/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q21
   ============================================================= */

// ---- QUESTION ----
// What is partial application, and what is the difference between doing it with Function.prototype.bind and doing it with a closure?

// ---- EXPLANATION ----
// Partial application means fixing some arguments ahead of time to create a new function.
// bind(thisValue, arg1) does this, and the same thing can be done manually with a closure.
// Difference: bind's first argument is this - important for object methods,
// but for a standalone function, null must be given.
// With closure, you don't need to worry about this at all.
// Common bug: writing bind(1, 2) thinking 1 is an argument - it's actually this.
// Also: bind gives a separate function, so a bound reference won't match in removeEventListener.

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
// bind, one argument fixed: 1150
// bind, two arguments fixed: 1150
// closure version: 1150
// bind and closure agree: true
// bound method: Welcome from Book Bazar
// Hello from undefined
// bind creates a NEW function reference: false

// ---- ANSWER ----
// Partial application = fixing some arguments ahead of time; both bind and closure can do it.
// bind's first argument is this, so pass null for a standalone function.
