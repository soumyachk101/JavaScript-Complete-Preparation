/* =============================================================
   08-Strings / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many vowels (a, e, i, o, u) appear in a
// given string, counting both uppercase and lowercase vowels.

// ---- EXPLANATION ----
// Keep a list of vowels, then loop over every character of the string and
// check if it's in the list using includes().
// Lowercasing the character first also catches uppercase vowels.
// Trap: checking only against "aeiou" directly would miss the A in "APPLE".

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
// Test 1 (education): 5
// Test 2 (APPLE): 2
// Test 3 (rhythm): 0
// Test 4 (Hello World): 3

// ---- ANSWER ----
// Lowercase each character and check it against "aeiou", incrementing a counter.
