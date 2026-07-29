/* =============================================================
   08-Strings / 08-practice-problems / Q10
   ============================================================= */

// ---- QUESTION ----
// Write a function that finds and returns the shortest word in a sentence.
// If several words tie, return the first one.

// ---- BEKKHA (Bangla) ----
// Longest-er ulto logic, kintu ekta boro trap ache: shortestWord-ke ""
// diye shuru korle sob somoy "" return korbe, karon "" sob theke choto.
// Tai prothom word diye initialize koro, tarpor baki word compare koro.
// strictly less than (<) use korle tie-te first word-i winner hoy.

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
// placeholder

// ---- UTTOR (short answer) ----
// shortestWord-ke prothom word diye initialize koro, "" diye noy - noyto
// answer sob somoy faka ashbe.
