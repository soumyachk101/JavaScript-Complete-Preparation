/* =============================================================
   08-Strings / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many consonants appear in a string,
// ignoring spaces, digits and punctuation.

// ---- BEKKHA (Bangla) ----
// Consonant mane holo letter kintu vowel noy. Tai duita condition lagbe:
// prothome dekho character-ta a-z range-er letter kina, tarpor dekho ota
// vowel noy.
// Trap: shudhu "vowel noy" check korle space, comma ar digit-o consonant
// hisebe count hoye jabe - eta khub common bhul.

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
// placeholder

// ---- UTTOR (short answer) ----
// Age letter kina check koro, tarpor vowel noy kina - duitai true hole
// consonant count barao.
