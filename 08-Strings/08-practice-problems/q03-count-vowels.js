/* =============================================================
   08-Strings / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many vowels (a, e, i, o, u) appear in a
// given string, counting both uppercase and lowercase vowels.

// ---- BEKKHA (Bangla) ----
// Ekta vowel-er list rakho, tarpor string-er protita character-er upor loop
// chalao ar list-e ache kina check koro includes() diye.
// Character-take lowercase kore nile uppercase vowel-o dhora porbe.
// Trap: shudhu "aeiou" check korle "APPLE"-r A miss hoye jabe.

// ---- CODE ----
function countVowels(inputText) {
  const vowelLetters = "aeiou";
  let vowelCount = 0;

  for (const currentCharacter of inputText.toLowerCase()) {
    if (vowelLetters.includes(currentCharacter)) {
      vowelCount = vowelCount + 1;
    }
  }
  return vowelCount;
}

console.log("Test 1 (education):", countVowels("education"));
console.log("Test 2 (APPLE):", countVowels("APPLE"));
console.log("Test 3 (rhythm):", countVowels("rhythm"));
console.log("Test 4 (Hello World):", countVowels("Hello World"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Character-gulo lowercase kore "aeiou"-r sathe milao ar counter barao.
