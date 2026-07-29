/* =============================================================
   06-Functions / 01-function-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you pass one function into another function as a callback?

// ---- EXPLANATION ----
// A callback is a function passed as an argument to another function,
// which then calls it whenever it wants to.
// This way, the same logic can produce different behaviors.
// Bug: if `()` is added when passing the callback, the function's result gets passed instead,
// and the caller trying to call that value gets a TypeError.

// ---- CODE ----
function applyToEachPrice(priceList, transformFunction) {
  const resultList = [];
  for (const currentPrice of priceList) {
    resultList.push(transformFunction(currentPrice));
  }
  return resultList;
}

function addGst(basePrice) {
  return basePrice + basePrice * 0.18;
}

function applyFlatDiscount(basePrice) {
  return basePrice - 50;
}

const priceList = [100, 200, 300];

console.log("with gst ->", applyToEachPrice(priceList, addGst));
console.log("with discount ->", applyToEachPrice(priceList, applyFlatDiscount));
console.log("inline arrow ->", applyToEachPrice(priceList, (basePrice) => basePrice * 2));

// ---- OUTPUT ----
// with gst -> [ 118, 236, 354 ]
// with discount -> [ 50, 150, 250 ]
// inline arrow -> [ 200, 400, 600 ]

// ---- ANSWER ----
// A callback must be passed without parentheses, so the receiver can call it itself.
