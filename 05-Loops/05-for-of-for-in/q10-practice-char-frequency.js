/* =============================================================
   05-Loops / 05-for-of-for-in / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Count how many times each character appears in a word, then print the
// result sorted by count (highest first).

// ---- EXPLANATION ----
// Three steps:
//   1) loop the string with for...of, keeping counts in an object
//   2) use Object.entries() to build an array of [char, count] pairs
//   3) use sort() to order them by count
// (count[char] ?? 0) + 1 — the first time it's undefined, so ?? 0 is needed.

// ---- CODE ----
const inputWord = "banana";
const characterCount = {};

for (const character of inputWord) {
  characterCount[character] = (characterCount[character] ?? 0) + 1;
}

console.log("count object:", characterCount);

const sortedCounts = Object.entries(characterCount).sort(
  (firstPair, secondPair) => secondPair[1] - firstPair[1]
);

for (const [character, count] of sortedCounts) {
  console.log(character, "->", count, "times");
}

// ---- OUTPUT ----
// count object: { b: 1, a: 3, n: 2 }
// a -> 3 times
// n -> 2 times
// b -> 1 times

// ---- ANSWER ----
// Use for...of to count into an object, then sort with Object.entries().sort().
