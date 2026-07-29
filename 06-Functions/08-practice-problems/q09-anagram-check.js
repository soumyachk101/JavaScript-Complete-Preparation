/* =============================================================
   06-Functions / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether two pieces of text are anagrams of each
// other, ignoring spaces, punctuation and letter case.

// ---- BEKKHA (Bangla) ----
// Anagram mane ek e letter gulo onno order e. Sob theke soja upay: dui text ke
// normalize (lowercase + non-letter remove) kore letter gulo sort kore milao.
// Sort korar age clean na korle "Dirty Room" er space letter hisebe count hoye
// jabe ar answer false ashbe.
// Common bug: `sort()` sorasori string e call kora -- string e sort nei,
// tai split("") kore array banate hobe.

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
// normalized: dimoortty vs dimoortty
// Dormitory / Dirty Room -> true
// normalized: ehllo vs dlorw
// hello / world -> false

// ---- UTTOR (short answer) ----
// Clean koro, letter sort koro, tarpor dui string compare koro.
// Space ar punctuation age na sorale answer bhul ashbe.
