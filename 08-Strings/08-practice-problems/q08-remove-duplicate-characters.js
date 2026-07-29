/* =============================================================
   08-Strings / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Write a function that removes duplicate characters from a string, keeping
// only the first occurrence of each character in its original order.

// ---- EXPLANATION ----
// Keep a result string, then for each character in a loop, check whether
// it's already in the result using includes(). If not, add it.
// This way, the original order is preserved.
// Trap: sorting first and then removing duplicates would destroy the
// order — the question asks to preserve it.

// ---- CODE ----
function removeDuplicateCharacters(inputText) {
  let uniqueText = "";

  for (const currentCharacter of inputText) {
    if (!uniqueText.includes(currentCharacter)) {
      uniqueText = uniqueText + currentCharacter;
    }
  }
  return uniqueText;
}

console.log("Test 1 (programming):", removeDuplicateCharacters("programming"));
console.log("Test 2 (aabbcc):", removeDuplicateCharacters("aabbcc"));
console.log("Test 3 (hello world):", removeDuplicateCharacters("hello world"));
console.log("Test 4 (abcd):", removeDuplicateCharacters("abcd"));

// ---- OUTPUT ----
// Test 1 (programming): progamin
// Test 2 (aabbcc): abc
// Test 3 (hello world): helo wrd
// Test 4 (abcd): abcd

// ---- ANSWER ----
// Add a character to the result only if it's not already there — this keeps order and drops duplicates.
