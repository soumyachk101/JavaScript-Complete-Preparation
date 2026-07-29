/* =============================================================
   05-Loops / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Count the vowels in a string.

// ---- BEKKHA (Bangla) ----
// Protita character-er upor ghure dekho seta vowel kina. Trap: "A" ar "a"
// alada character, tai age lowercase kore nao — na hole capital vowel
// bad pore jabe. Check korar sob theke porishkar upay:
// "aeiou".includes(currentCharacter).

// ---- CODE ----
const inputText = "JavaScript Is Awesome";

let vowelCount = 0;
for (const currentCharacter of inputText.toLowerCase()) {
  if ("aeiou".includes(currentCharacter)) {
    vowelCount++;
  }
}

console.log("Text:", inputText);
console.log("Vowel count:", vowelCount);

// Lowercase na korle ki hoy
let wrongCount = 0;
for (const currentCharacter of inputText) {
  if ("aeiou".includes(currentCharacter)) wrongCount++;
}
console.log("Lowercase na korle:", wrongCount);

// ---- OUTPUT ----
// Text: JavaScript Is Awesome
// Vowel count: 8
// Lowercase na korle: 6

// ---- UTTOR (short answer) ----
// Age toLowerCase() koro, tarpor "aeiou".includes(char) diye gono.
