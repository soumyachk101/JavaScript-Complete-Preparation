/* =============================================================
   08-Strings / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds and returns the longest word in a sentence.
// If several words tie, return the first one.

// ---- EXPLANATION ----
// Split the sentence into words, store the first word in a longestWord
// variable, then loop and update it whenever a longer word is found.
// Using strictly greater than (>) in the comparison keeps the first tied
// word as the winner.
// Trap: leaving longestWord as undefined instead of "" would cause a
// .length error; guard for an empty sentence too.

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
// Test 1: JavaScript
// Test 2: cat
// Test 3: extraordinary
// Test 4 (empty): ""

// ---- ANSWER ----
// Split into words and loop through, keeping the word with the greater length in longestWord.
