/* =============================================================
   05-Loops / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Build a frequency count of characters in a string.

// ---- EXPLANATION ----
// Keep an object where key = character, value = how many times it appeared.
// Trap: the first time a key doesn't exist yet, so count is undefined and
// undefined + 1 = NaN. Fix: write (countMap[key] || 0) + 1. Also, using a
// Map instead of an object avoids conflicts with built-in keys like "constructor".

// ---- CODE ----
const inputText = "banana";

const characterCountMap = {};
for (const currentCharacter of inputText) {
  characterCountMap[currentCharacter] = (characterCountMap[currentCharacter] || 0) + 1;
}

console.log("Frequency:", characterCountMap);
console.log("how many 'a's:", characterCountMap.a);

// What happens without the || 0 guard
const brokenMap = {};
brokenMap.x = brokenMap.x + 1;
console.log("without the guard:", brokenMap);

// ---- OUTPUT ----
// Frequency: { b: 1, a: 3, n: 2 }
// how many 'a's: 3
// without the guard: { x: NaN }

// ---- ANSWER ----
// countMap[key] = (countMap[key] || 0) + 1 — without the guard you'd get NaN.
