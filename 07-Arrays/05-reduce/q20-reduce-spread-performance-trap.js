/* =============================================================
   07-Arrays / 05-reduce / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is spreading the accumulator ({ ...accumulator }) inside reduce() a performance trap?

// ---- BEKKHA (Bangla) ----
// { ...acc } protibar puro object COPY kore - n ta step-e n ta copy, mane O(n^2).
// 10 ta item-e bojha jay na, kintu 10,000 item-e page freeze hoye jabe.
// Accumulator ta reduce()-er nijer jinis, bair theke keu dekhe na - tai mutate kora safe.
// Sothik: acc[key] = value; return acc;

// ---- CODE ----
const wordList = ["ek", "dui", "ek", "tin", "dui", "ek"];
let spreadCopyCount = 0;
let mutateWriteCount = 0;

const slowResult = wordList.reduce(function (countMap, currentWord) {
  spreadCopyCount = spreadCopyCount + Object.keys(countMap).length;
  return { ...countMap, [currentWord]: (countMap[currentWord] || 0) + 1 };
}, {});

const fastResult = wordList.reduce(function (countMap, currentWord) {
  mutateWriteCount = mutateWriteCount + 1;
  countMap[currentWord] = (countMap[currentWord] || 0) + 1;
  return countMap;
}, {});

console.log("slowResult ->", slowResult);
console.log("fastResult ->", fastResult);
console.log("spread-e koto key copy holo ->", spreadCopyCount);
console.log("mutate-e koto write holo ->", mutateWriteCount);

// ---- OUTPUT ----
// slowResult -> { ek: 3, dui: 2, tin: 1 }
// fastResult -> { ek: 3, dui: 2, tin: 1 }
// spread-e koto key copy holo -> 11
// mutate-e koto write holo -> 6

// ---- UTTOR (short answer) ----
// Spread protibar puro object copy kore (O(n^2)); accumulator mutate kora-i sothik.
