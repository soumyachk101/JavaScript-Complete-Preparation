/* =============================================================
   09-Objects / 02-methods-and-this / Q20
   ============================================================= */

// ---- QUESTION ----
// How does the optional thisArg of forEach/map fix `this` in a normal callback?

// ---- EXPLANATION ----
// map, forEach, and filter accept an extra argument at the end — thisArg.
// A normal function callback loses this, but passing thisArg makes that
// value become this.
// However, thisArg does NOT work with an arrow callback — an arrow's this
// can't be reassigned.
// In practice, using an arrow function is simpler; you'll see thisArg mostly in older code.

// ---- CODE ----
const taxCalculator = {
  taxRate: 0.2,
  applyToAll(priceList) {
    return priceList.map(function (currentPrice) {
      return currentPrice + currentPrice * this.taxRate;
    }, this);
  },
  brokenApply(priceList) {
    return priceList.map(function (currentPrice) {
      return currentPrice + currentPrice * (this?.taxRate ?? 0);
    });
  },
};

console.log("with thisArg =", taxCalculator.applyToAll([100, 200]));
console.log("without thisArg =", taxCalculator.brokenApply([100, 200]));

// ---- OUTPUT ----
// with thisArg = [ 120, 240 ]
// without thisArg = [ 100, 200 ]

// ---- ANSWER ----
// map/forEach's last argument, thisArg, sets this for a normal callback; it doesn't work with an arrow function.
