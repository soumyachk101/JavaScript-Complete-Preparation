/* =============================================================
   06-Functions / 01-function-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you pass one function into another function as a callback?

// ---- BEKKHA (Bangla) ----
// Callback mane emon function ja onno function-e argument hisebe jay,
// ar sei function nijer ichhemoto tar-ke call kore.
// Ei bhabe ek-i logic diye alada alada behaviour banano jay.
// Bug: callback pathanor somoy `()` diye dile function-er result jay,
// ar caller sei value-ke call korte giye TypeError khay.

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

console.log("gst soho ->", applyToEachPrice(priceList, addGst));
console.log("discount soho ->", applyToEachPrice(priceList, applyFlatDiscount));
console.log("inline arrow ->", applyToEachPrice(priceList, (basePrice) => basePrice * 2));

// ---- OUTPUT ----
// gst soho -> [ 118, 236, 354 ]
// discount soho -> [ 50, 150, 250 ]
// inline arrow -> [ 200, 400, 600 ]

// ---- UTTOR (short answer) ----
// Callback bracket chhara pathate hoy, jate receiver nijei take call korte pare.
