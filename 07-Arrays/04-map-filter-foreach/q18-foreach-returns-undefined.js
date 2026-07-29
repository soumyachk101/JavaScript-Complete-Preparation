/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q18
   ============================================================= */

// ---- QUESTION ----
// What does forEach() itself return, and can you chain another method after it?

// ---- EXPLANATION ----
// forEach() always returns undefined - not an array.
// So writing .forEach().filter() will crash trying to call filter on undefined.
// If you need to chain, use map()/filter() - these return arrays.
// The error below is caught with try/catch so the file can keep running.

// ---- CODE ----
const priceList = [10, 20, 30];

const forEachResult = priceList.forEach(function (currentPrice) {
  return currentPrice * 2;
});
console.log("what forEach returns ->", forEachResult);

try {
  const chained = priceList.forEach(function (currentPrice) {
    return currentPrice;
  }).filter(Boolean);
  console.log("chained ->", chained);
} catch (err) {
  console.log("error when trying to chain ->", err.message);
}

// ---- OUTPUT ----
// what forEach returns -> undefined
// error when trying to chain -> Cannot read properties of undefined (reading 'filter')

// ---- ANSWER ----
// forEach() returns undefined, so you cannot chain after it.
