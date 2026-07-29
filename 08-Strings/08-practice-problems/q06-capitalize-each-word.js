/* =============================================================
   08-Strings / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a function that capitalizes the first letter of every word in a
// sentence and keeps the rest of each word in lowercase.

// ---- EXPLANATION ----
// Split the sentence by spaces, then for each word, uppercase the first
// character and lowercase the rest with slice(1).
// Finally, join(" ") to stitch them back together.
// Trap: trying to change word[0] = "A" does nothing, since strings are
// immutable — you must build a new string.

// ---- CODE ----
function capitalizeWords(inputSentence) {
  const wordList = inputSentence.split(" ");
  const capitalizedList = wordList.map(function (currentWord) {
    if (currentWord === "") {
      return currentWord;
    }
    const firstLetter = currentWord[0].toUpperCase();
    const remainingLetters = currentWord.slice(1).toLowerCase();
    return firstLetter + remainingLetters;
  });
  return capitalizedList.join(" ");
}

console.log("Test 1:", capitalizeWords("hello world from dhaka"));
console.log("Test 2:", capitalizeWords("jAVAsCRIPT is FUN"));
console.log("Test 3:", capitalizeWords("soumya"));

// ---- OUTPUT ----
// Test 1: Hello World From Dhaka
// Test 2: Javascript Is Fun
// Test 3: Soumya

// ---- ANSWER ----
// Split into words, build each new word with an uppercase first letter + lowercase rest, then join.
