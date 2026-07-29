/* =============================================================
   08-Strings / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the first character in a string that does
// not repeat anywhere else, or null when every character repeats.

// ---- BEKKHA (Bangla) ----
// Duita pass lagbe. Prothom pass-e frequency count banao, ditiyo pass-e
// original order-e ghure prothom je character-er count 1, take return koro.
// Ei duita pass-er order-i asol - noyto "first" garanty thake na.
// Trap: ek pass-e indexOf === lastIndexOf check korleo cholbe kintu seta
// boro string-e onek slow hoy.

// ---- CODE ----
function findFirstNonRepeatingCharacter(inputText) {
  const frequencyMap = {};

  for (const currentCharacter of inputText) {
    frequencyMap[currentCharacter] = (frequencyMap[currentCharacter] || 0) + 1;
  }

  for (const currentCharacter of inputText) {
    if (frequencyMap[currentCharacter] === 1) {
      return currentCharacter;
    }
  }
  return null;
}

console.log("Test 1 (swiss):", findFirstNonRepeatingCharacter("swiss"));
console.log("Test 2 (aabbcc):", findFirstNonRepeatingCharacter("aabbcc"));
console.log("Test 3 (javascript):", findFirstNonRepeatingCharacter("javascript"));
console.log("Test 4 (relevel):", findFirstNonRepeatingCharacter("relevel"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Ek pass-e count banao, arek pass-e original order-e count === 1 khojo.
