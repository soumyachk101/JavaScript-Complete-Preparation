/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q18
   ============================================================= */

// ---- QUESTION ----
// What does forEach() itself return, and can you chain another method after it?

// ---- BEKKHA (Bangla) ----
// forEach() sob somoy undefined return kore - array noy.
// Tai .forEach().filter() likhle undefined-er upor filter chalate giye crash korbe.
// Chain korte hole map()/filter() use koro, egulo array ferot dey.
// Niche error-ta try/catch diye dhora hoyeche jate file cholte pare.

// ---- CODE ----
const priceList = [10, 20, 30];

const forEachResult = priceList.forEach(function (currentPrice) {
  return currentPrice * 2;
});
console.log("forEach ki return kore ->", forEachResult);

try {
  const chained = priceList.forEach(function (currentPrice) {
    return currentPrice;
  }).filter(Boolean);
  console.log("chained ->", chained);
} catch (err) {
  console.log("chain korte gele error ->", err.message);
}

// ---- OUTPUT ----
// forEach ki return kore -> undefined
// chain korte gele error -> Cannot read properties of undefined (reading 'filter')

// ---- UTTOR (short answer) ----
// forEach() undefined return kore, tai er por chain kora jay na.
