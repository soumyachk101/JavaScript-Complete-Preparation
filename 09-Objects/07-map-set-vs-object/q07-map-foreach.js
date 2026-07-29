/* =============================================================
   09-Objects / 07-map-set-vs-object / Q07
   ============================================================= */

// ---- QUESTION ----
// How does map.forEach() work and what is the argument order?

// ---- EXPLANATION ----
// Map has its own forEach, and the callback receives (value, key, wholeMap) —
// value FIRST, key second. That matches array.forEach where the value comes
// before the index.
// It walks the entries in insertion order and always returns undefined, so it
// cannot be chained the way array methods can.
// Common trap: writing (key, value) in the callback because .set(key, value)
// puts the key first. The names then hold swapped data and nothing warns you.

// ---- CODE ----
const productPriceMap = new Map([
  ["keyboard", 1200],
  ["mouse", 450],
  ["monitor", 8900],
]);

productPriceMap.forEach(function (priceValue, productKey) {
  console.log(productKey + " costs " + priceValue);
});

// the third argument is the map itself
productPriceMap.forEach(function (priceValue, productKey, sourceMap) {
  console.log(productKey + " is 1 of " + sourceMap.size + " products");
});

// the trap: names swapped by mistake
productPriceMap.forEach(function (productKey, priceValue) {
  console.log("swapped names give productKey =", productKey);
});

const forEachResult = productPriceMap.forEach(function () {});
console.log("forEach return value =", forEachResult);

// ---- OUTPUT ----
// keyboard costs 1200
// mouse costs 450
// monitor costs 8900
// keyboard is 1 of 3 products
// mouse is 1 of 3 products
// monitor is 1 of 3 products
// swapped names give productKey = 1200
// swapped names give productKey = 450
// swapped names give productKey = 8900
// forEach return value = undefined

// ---- ANSWER ----
// map.forEach((value, key, map) => ...) runs in insertion order with the VALUE as the first argument and the key second.
