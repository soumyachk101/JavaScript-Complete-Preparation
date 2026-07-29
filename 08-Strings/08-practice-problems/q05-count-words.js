/* =============================================================
   08-Strings / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many words a sentence contains, handling
// extra spaces at the start, end or in between words.

// ---- BEKKHA (Bangla) ----
// Age trim() diye dui pashe-r extra space sarao, tarpor split(/\s+/) diye
// bhago - ei regex ek ba tar beshi whitespace-ke ekta separator dhore.
// Empty string-er jonno alada check lagbe.
// Trap: split(" ") likhle double space-e faka string toiri hoy ar word
// count beshi dekhay.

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
// placeholder

// ---- UTTOR (short answer) ----
// trim() kore split(/\s+/) korle multiple space thakleo word count thik thake.
