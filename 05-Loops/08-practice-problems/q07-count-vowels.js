/* =============================================================
   05-Loops / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Count the vowels in a string.

// ---- EXPLANATION ----
// Loop over every character and check if it's a vowel. Trap: "A" and "a"
// are different characters, so lowercase it first — otherwise capital
// vowels get missed. The clearest way to check is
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

// What happens without lowercasing
let wrongCount = 0;
for (const currentCharacter of inputText) {
  if ("aeiou".includes(currentCharacter)) wrongCount++;
}
console.log("without lowercasing:", wrongCount);

// ---- OUTPUT ----
// Text: JavaScript Is Awesome
// Vowel count: 8
// without lowercasing: 6

// ---- ANSWER ----
// Call toLowerCase() first, then count with "aeiou".includes(char).
