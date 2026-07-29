/* =============================================================
   08-Strings / 06-regex-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does matchAll() throw an error when the regex is missing the g flag?

// ---- EXPLANATION ----
// matchAll() wants to give FULL detail (groups + index) for every match, so
// the spec requires the g flag — without it, it throws a TypeError.
// It returns an iterator, not an array, so you need Array.from() or spread.
// Big advantage: while match() with g loses the capture groups, matchAll
// keeps them.

// ---- CODE ----
const priceText = "pen 30 taka, khata 45 taka";

try {
  Array.from(priceText.matchAll(/(\d+) taka/));
} catch (err) {
  console.log("without g -> error name:", err.name);
}

const allPriceMatches = Array.from(priceText.matchAll(/(\d+) taka/g));
console.log("total matches ->", allPriceMatches.length);
console.log("first full    ->", allPriceMatches[0][0]);
console.log("first group   ->", allPriceMatches[0][1]);
console.log("first index   ->", allPriceMatches[0].index);
console.log("all numbers   ->", JSON.stringify(allPriceMatches.map((one) => one[1])));

// ---- OUTPUT ----
// without g -> error name: TypeError
// total matches -> 2
// first full    -> 30 taka
// first group   -> 30
// first index   -> 4
// all numbers   -> ["30","45"]

// ---- ANSWER ----
// matchAll requires the g flag or it throws a TypeError; it returns an iterator, so use Array.from.
