/* =============================================================
   08-Strings / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the first character in a string that does
// not repeat anywhere else, or null when every character repeats.

// ---- EXPLANATION ----
// You need two passes. The first pass builds a frequency count, the second
// pass walks the original order and returns the first character whose
// count is 1. The order of these two passes is what really matters —
// otherwise "first" isn't guaranteed.
// Trap: checking indexOf === lastIndexOf in one pass also works, but it's
// much slower on a large string.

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
// Test 1 (swiss): w
// Test 2 (aabbcc): null
// Test 3 (javascript): j
// Test 4 (relevel): r

// ---- ANSWER ----
// Build a count in one pass, then in another pass find the first character with count === 1.
