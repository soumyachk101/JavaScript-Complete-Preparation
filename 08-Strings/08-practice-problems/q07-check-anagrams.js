/* =============================================================
   08-Strings / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks whether two strings are anagrams of each
// other, ignoring case and spaces.

// ---- EXPLANATION ----
// An anagram means two words have exactly the same letters with the same
// frequency, just in a different order. Easy trick: lowercase both,
// remove spaces, sort the letters, then compare after joining them back.
// Trap: you don't need a length check if you're sorting, but if you don't
// remove spaces, "listen" and "si lent" would give a wrong result.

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
// Test 1 (listen/silent): true
// Test 2 (Dormitory/Dirty Room): true
// Test 3 (hello/world): false
// Test 4 (aab/abb): false

// ---- ANSWER ----
// Normalize both strings and sort their letters; if the sorted versions match, they're anagrams.
