/* =============================================================
   09-Objects / 03-object-static-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// How does Object.fromEntries() reverse Object.entries()?

// ---- BEKKHA (Bangla) ----
// fromEntries [key, value] pair-er list neye abar object banay - entries-er ulto.
// Ei duita mile ekta powerful pattern: entries -> map/filter -> fromEntries.
// Mane object-er upor array-r shob tool use kore abar object-e phire asha.
// Duplicate key thakle sesher tai jite jay.

// ---- CODE ----
const pairList = [
  ["language", "JavaScript"],
  ["year", 1995],
  ["language", "TypeScript"],
];

const builtObject = Object.fromEntries(pairList);
console.log("banano object =", builtObject);

const priceTable = { pen: 10, book: 200, bag: 900 };
const doubledPrices = Object.fromEntries(
  Object.entries(priceTable).map(([itemName, price]) => [itemName, price * 2])
);
console.log("double kora =", doubledPrices);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// fromEntries pair-list theke object banay; entries -> map -> fromEntries strong combo.
