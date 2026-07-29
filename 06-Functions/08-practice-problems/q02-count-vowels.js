/* =============================================================
   06-Functions / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many vowels are present in a sentence,
// treating uppercase and lowercase letters the same.

// ---- EXPLANATION ----
// To count vowels, first lowercase the whole text, otherwise "A" and "a" would
// be treated differently and the count would come out too low.
// Keeping a vowel string and checking with `includes()` does the job.
// Common bug: using a wrong index like `text[i+1]` instead of `for (const c of
// text)`, or not lowercasing -- missing the A after B in "Bangladesh".

// ---- CODE ----
function countVowels(sentenceText) {
  const vowelLetters = "aeiou";
  let vowelCount = 0;

  for (const singleChar of sentenceText.toLowerCase()) {
    if (vowelLetters.includes(singleChar)) {
      vowelCount = vowelCount + 1;
    }
  }
  return vowelCount;
}

console.log("Bangladesh ->", countVowels("Bangladesh"));
console.log("JavaScript is fun ->", countVowels("JavaScript is fun"));
console.log("rhythm ->", countVowels("rhythm"));
console.log("empty string ->", countVowels(""));

// ---- OUTPUT ----
// Bangladesh -> 3
// JavaScript is fun -> 5
// rhythm -> 0
// empty string -> 0

// ---- ANSWER ----
// Lowercase it, then check whether each character is in the vowel list.
// A simple loop + includes = done.
