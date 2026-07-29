/* =============================================================
   08-Strings / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a function that capitalizes the first letter of every word in a
// sentence and keeps the rest of each word in lowercase.

// ---- BEKKHA (Bangla) ----
// Sentence-ke space diye split koro, protita word-e prothom character
// toUpperCase koro ar baki ongsho slice(1) diye niye toLowerCase koro.
// Sesh-e join(" ") diye jora lagao.
// Trap: word[0] = "A" likhe bodlanor cheshta korle kichui hobe na, karon
// string immutable - notun string banate hobe.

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
// placeholder

// ---- UTTOR (short answer) ----
// Word-e bhag koro, prothom letter upper + baki lower jure notun word banao,
// tarpor join koro.
