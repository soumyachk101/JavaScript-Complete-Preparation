/* =============================================================
   08-Strings / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds and returns the shortest word in a sentence.
// If several words tie, return the first one.

// ---- EXPLANATION ----
// This is the reverse logic of "longest", but there's a big trap: starting
// shortestWord with "" would always return "", since "" is the shortest possible.
// So initialize it with the first word instead, then compare the rest.
// Using strictly less than (<) makes the first tied word the winner.

// ---- CODE ----
function findShortestWord(inputSentence) {
  const wordList = inputSentence.trim().split(/\s+/);
  let shortestWord = wordList[0];

  for (const currentWord of wordList) {
    if (currentWord.length < shortestWord.length) {
      shortestWord = currentWord;
    }
  }
  return shortestWord;
}

console.log("Test 1:", findShortestWord("I love learning JavaScript deeply"));
console.log("Test 2:", findShortestWord("apple fig banana"));
console.log("Test 3:", findShortestWord("cat bat rat"));

// ---- OUTPUT ----
// Test 1: I
// Test 2: fig
// Test 3: cat

// ---- ANSWER ----
// Initialize shortestWord with the first word, not "" — otherwise the answer would always be empty.
