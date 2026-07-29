/* =============================================================
   09-Objects / 02-methods-and-this / Q20
   ============================================================= */

// ---- QUESTION ----
// How does the optional thisArg of forEach/map fix `this` in a normal callback?

// ---- BEKKHA (Bangla) ----
// map, forEach, filter er sesh-e ekta extra argument dewa jay - thisArg.
// Normal function callback-e this hariye jay, kintu thisArg dile sei value this hoy.
// Kintu arrow callback-e thisArg kaj kore NA - arrow-er this bodlano jay na.
// Practical-e arrow use korai simple, thisArg purono code-e dekhbe.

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

console.log("thisArg diye =", taxCalculator.applyToAll([100, 200]));
console.log("thisArg chara =", taxCalculator.brokenApply([100, 200]));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// map/forEach-er sesh argument thisArg normal callback-er this set kore; arrow-e kaj kore na.
