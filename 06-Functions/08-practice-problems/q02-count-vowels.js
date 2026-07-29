/* =============================================================
   06-Functions / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many vowels are present in a sentence,
// treating uppercase and lowercase letters the same.

// ---- BEKKHA (Bangla) ----
// Vowel count korte hole prothome puro text ke lowercase kore nite hoy,
// noyto "A" ar "a" alada dhora pore ar count kom ashe.
// Ekta vowel string rekhe `includes()` diye check korlei kaj hoye jay.
// Common bug: `for (const c of text)` er bodole index bhul kore `text[i+1]`
// dhora, ba lowercase na kora -> "Bangladesh" er B er por A miss hoye jay.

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

// ---- UTTOR (short answer) ----
// Lowercase kore protita character vowel list e ache kina check koro.
// Simple loop + includes = kaj shesh.
