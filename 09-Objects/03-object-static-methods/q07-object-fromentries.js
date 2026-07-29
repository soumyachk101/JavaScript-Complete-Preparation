/* =============================================================
   09-Objects / 03-object-static-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// How does Object.fromEntries() reverse Object.entries()?

// ---- EXPLANATION ----
// fromEntries takes a list of [key, value] pairs and builds an object from
// them — the reverse of entries.
// Together, these two form a powerful pattern: entries -> map/filter -> fromEntries.
// This means you can use all of an array's tools on an object and come
// back to an object at the end.
// If there's a duplicate key, the last one wins.

// ---- CODE ----
const pairList = [
  ["language", "JavaScript"],
  ["year", 1995],
  ["language", "TypeScript"],
];

const builtObject = Object.fromEntries(pairList);
console.log("built object =", builtObject);

const priceTable = { pen: 10, book: 200, bag: 900 };
const doubledPrices = Object.fromEntries(
  Object.entries(priceTable).map(([itemName, price]) => [itemName, price * 2])
);
console.log("doubled =", doubledPrices);

// ---- OUTPUT ----
// built object = { language: 'TypeScript', year: 1995 }
// doubled = { pen: 20, book: 400, bag: 1800 }

// ---- ANSWER ----
// fromEntries builds an object from a pair-list; entries -> map -> fromEntries is a strong combo.
