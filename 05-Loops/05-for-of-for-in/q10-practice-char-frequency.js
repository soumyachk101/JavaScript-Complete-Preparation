/* =============================================================
   05-Loops / 05-for-of-for-in / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Count how many times each character appears in a word, then print the
// result sorted by count (highest first).

// ---- BEKKHA (Bangla) ----
// Tinte step:
//   1) for...of diye string ghuro, ekta object-e count rakho
//   2) Object.entries() diye [char, count] jorar array banao
//   3) sort() diye count onujayi sajao
// (count[char] ?? 0) + 1 — prothom bar undefined thake, tai ?? 0 dorkar.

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
  console.log(character, "->", count, "bar");
}

// ---- OUTPUT ----
// count object: { b: 1, a: 3, n: 2 }
// a -> 3 bar
// n -> 2 bar
// b -> 1 bar

// ---- UTTOR (short answer) ----
// for...of + object-e count, tarpor Object.entries().sort() diye sajao.
