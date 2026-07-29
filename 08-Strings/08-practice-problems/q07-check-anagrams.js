/* =============================================================
   08-Strings / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether two strings are anagrams of each
// other, ignoring case and spaces.

// ---- BEKKHA (Bangla) ----
// Anagram mane duita word-e ekdom same letter same barbar ache, shudhu
// order alada. Sohoj trick: dutokei lowercase koro, space sarao, letter
// sort koro, tarpor jora laganor por compare koro.
// Trap: length check na kore sort korleo cholbe, kintu space na sarale
// "listen" ar "si lent" bhul result debe.

// ---- CODE ----
function areAnagrams(firstText, secondText) {
  function normalizeText(rawText) {
    return rawText.toLowerCase().split(" ").join("").split("").sort().join("");
  }
  return normalizeText(firstText) === normalizeText(secondText);
}

console.log("Test 1 (listen/silent):", areAnagrams("listen", "silent"));
console.log("Test 2 (Dormitory/Dirty Room):", areAnagrams("Dormitory", "Dirty Room"));
console.log("Test 3 (hello/world):", areAnagrams("hello", "world"));
console.log("Test 4 (aab/abb):", areAnagrams("aab", "abb"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Duita string normalize kore letter sort koro; sorted version same hole
// era anagram.
