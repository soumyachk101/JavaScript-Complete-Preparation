/* =============================================================
   08-Strings / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a function that builds an object mapping each character of a string
// to the number of times it appears, ignoring spaces.

// ---- BEKKHA (Bangla) ----
// Ekta khali object nao, tarpor loop-e protita character-er count barao.
// Prothom bar dekha character-er jonno count undefined thake, tai
// (frequencyMap[char] || 0) + 1 pattern use koro.
// Trap: object-ke direct console.log korle nested bhabe print hoy, tai
// JSON.stringify use korchi jate output ek line-e thake.

// ---- CODE ----
function buildCharacterFrequency(inputText) {
  const frequencyMap = {};

  for (const currentCharacter of inputText) {
    if (currentCharacter === " ") {
      continue;
    }
    frequencyMap[currentCharacter] = (frequencyMap[currentCharacter] || 0) + 1;
  }
  return frequencyMap;
}

console.log("Test 1 (hello):", JSON.stringify(buildCharacterFrequency("hello")));
console.log("Test 2 (aab bcc):", JSON.stringify(buildCharacterFrequency("aab bcc")));
console.log("Test 3 (javascript):", JSON.stringify(buildCharacterFrequency("javascript")));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Object-e (map[char] || 0) + 1 kore count rakho; space skip koro.
