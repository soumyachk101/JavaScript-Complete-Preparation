/* =============================================================
   07-Arrays / 05-reduce / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is spreading the accumulator ({ ...accumulator }) inside reduce() a performance trap?

// ---- EXPLANATION ----
// { ...acc } copies the WHOLE object on every step - n copies over n steps, meaning O(n^2).
// You won't notice it with 10 items, but with 10,000 items the page will freeze.
// The accumulator belongs to reduce() itself, no one outside sees it - so mutating it is safe.
// Correct approach: acc[key] = value; return acc;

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
console.log("how many keys got copied with spread ->", spreadCopyCount);
console.log("how many writes with mutation ->", mutateWriteCount);

// ---- OUTPUT ----
// slowResult -> { ek: 3, dui: 2, tin: 1 }
// fastResult -> { ek: 3, dui: 2, tin: 1 }
// how many keys got copied with spread -> 11
// how many writes with mutation -> 6

// ---- ANSWER ----
// Spread copies the whole object every time (O(n^2)); mutating the accumulator is the correct approach.
