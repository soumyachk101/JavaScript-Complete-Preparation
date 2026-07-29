/* =============================================================
   06-Functions / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether two pieces of text are anagrams of each
// other, ignoring spaces, punctuation and letter case.

// ---- EXPLANATION ----
// An anagram means the same letters in a different order. The simplest
// approach: normalize both texts (lowercase + remove non-letters), sort the
// letters, and compare.
// If not cleaned before sorting, "Dirty Room"'s space would get counted as a
// letter and the answer would come back false.
// Common bug: calling `sort()` directly on a string -- strings don't have
// sort, so split("") is needed to make an array first.

// ---- CODE ----
function normalizeWord(wordText) {
  return wordText
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .split("")
    .sort()
    .join("");
}

function areAnagrams(firstWord, secondWord) {
  const firstNormalized = normalizeWord(firstWord);
  const secondNormalized = normalizeWord(secondWord);
  console.log("normalized:", firstNormalized, "vs", secondNormalized);
  return firstNormalized === secondNormalized;
}

console.log("listen / silent ->", areAnagrams("listen", "silent"));
console.log("Dormitory / Dirty Room ->", areAnagrams("Dormitory", "Dirty Room"));
console.log("hello / world ->", areAnagrams("hello", "world"));

// ---- OUTPUT ----
// normalized: eilnst vs eilnst
// listen / silent -> true
// normalized: dimoorrty vs dimoorrty
// Dormitory / Dirty Room -> true
// normalized: ehllo vs dlorw
// hello / world -> false

// ---- ANSWER ----
// Clean them up, sort the letters, then compare the two strings.
// If spaces and punctuation aren't removed first, the answer will be wrong.
