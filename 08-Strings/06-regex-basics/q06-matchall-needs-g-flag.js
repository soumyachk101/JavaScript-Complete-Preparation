/* =============================================================
   08-Strings / 06-regex-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does matchAll() throw an error when the regex is missing the g flag?

// ---- BEKKHA (Bangla) ----
// matchAll() shob match-er PURA detail (group + index) dite chay, tai
// spec bole g flag baddhotamulok - na dile TypeError throw kore.
// Eta iterator return kore, array noy; tai Array.from() ba spread lage.
// Boro subidha: match() with g je capture group hariye fele, matchAll
// sheta rakhe.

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
// placeholder

// ---- UTTOR (short answer) ----
// matchAll-e g flag must, na dile TypeError; eta iterator dey tai Array.from lage.
