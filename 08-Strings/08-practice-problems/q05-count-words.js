/* =============================================================
   08-Strings / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many words a sentence contains, handling
// extra spaces at the start, end or in between words.

// ---- EXPLANATION ----
// First trim() to remove extra spaces from both ends, then split with
// /\s+/ — this regex treats one or more whitespace characters as a single separator.
// An empty string needs a separate check.
// Trap: writing split(" ") would create empty strings at double spaces and
// inflate the word count.

// ---- CODE ----
function countWords(inputSentence) {
  const trimmedSentence = inputSentence.trim();
  if (trimmedSentence === "") {
    return 0;
  }
  const wordList = trimmedSentence.split(/\s+/);
  return wordList.length;
}

console.log("Test 1 (simple):", countWords("I love JavaScript"));
console.log("Test 2 (extra spaces):", countWords("   too    many   spaces  "));
console.log("Test 3 (empty):", countWords("   "));
console.log("Test 4 (one word):", countWords("Soumya"));

// ---- OUTPUT ----
// Test 1 (simple): 3
// Test 2 (extra spaces): 3
// Test 3 (empty): 0
// Test 4 (one word): 1

// ---- ANSWER ----
// trim() then split(/\s+/) keeps the word count correct even with multiple spaces.
