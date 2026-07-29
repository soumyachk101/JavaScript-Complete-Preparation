/* =============================================================
   08-Strings / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds and returns the longest word in a sentence.
// If several words tie, return the first one.

// ---- BEKKHA (Bangla) ----
// Sentence-ke word-e bhago, ekta longestWord variable-e prothom word rakho,
// tarpor loop kore boro word pele update koro.
// Compare-e strictly greater than (>) use korle first-er tie winner thake.
// Trap: longestWord-ke "" na diye undefined rakhle .length error debe;
// empty sentence-er jonno alada guard rakha bhalo.

// ---- CODE ----
function findLongestWord(inputSentence) {
  const wordList = inputSentence.trim().split(/\s+/);
  let longestWord = "";

  for (const currentWord of wordList) {
    if (currentWord.length > longestWord.length) {
      longestWord = currentWord;
    }
  }
  return longestWord;
}

console.log("Test 1:", findLongestWord("I love learning JavaScript deeply"));
console.log("Test 2:", findLongestWord("cat bat rat"));
console.log("Test 3:", findLongestWord("extraordinary"));
console.log("Test 4 (empty):", JSON.stringify(findLongestWord("   ")));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Word-e bhag kore loop chalao, jar length beshi take longestWord-e rakho.
