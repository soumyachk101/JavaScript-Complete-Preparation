/* =============================================================
   08-Strings / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many consonants appear in a string,
// ignoring spaces, digits and punctuation.

// ---- EXPLANATION ----
// A consonant is a letter that isn't a vowel. So you need two conditions:
// first check if the character is a letter in the a-z range, then check
// that it isn't a vowel.
// Trap: checking only "not a vowel" would count spaces, commas and digits
// as consonants too — this is a very common mistake.

// ---- CODE ----
function countConsonants(inputText) {
  const vowelLetters = "aeiou";
  let consonantCount = 0;

  for (const currentCharacter of inputText.toLowerCase()) {
    const isLetter = currentCharacter >= "a" && currentCharacter <= "z";
    if (isLetter && !vowelLetters.includes(currentCharacter)) {
      consonantCount = consonantCount + 1;
    }
  }
  return consonantCount;
}

console.log("Test 1 (education):", countConsonants("education"));
console.log("Test 2 (Hello World):", countConsonants("Hello World"));
console.log("Test 3 (js 2024, fast!):", countConsonants("js 2024, fast!"));
console.log("Test 4 (aeiou):", countConsonants("aeiou"));

// ---- OUTPUT ----
// Test 1 (education): 4
// Test 2 (Hello World): 7
// Test 3 (js 2024, fast!): 5
// Test 4 (aeiou): 0

// ---- ANSWER ----
// First check if it's a letter, then check that it's not a vowel — if both are true, count it as a consonant.
