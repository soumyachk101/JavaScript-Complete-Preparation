/* =============================================================
   05-Loops / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Build a frequency count of characters in a string.

// ---- BEKKHA (Bangla) ----
// Ekta object rakho jekhane key = character, value = koto bar elo.
// Trap: prothom bar key-ta nei, tai count undefined thake ar
// undefined + 1 = NaN. Fix: (countMap[key] || 0) + 1 likho. Ar object-er
// bodole Map use korle "constructor" er moto built-in key-er sathe
// conflict hobe na.

// ---- CODE ----
const inputText = "banana";

const characterCountMap = {};
for (const currentCharacter of inputText) {
  characterCountMap[currentCharacter] = (characterCountMap[currentCharacter] || 0) + 1;
}

console.log("Frequency:", characterCountMap);
console.log("Koto ta 'a':", characterCountMap.a);

// || 0 na dile
const brokenMap = {};
brokenMap.x = brokenMap.x + 1;
console.log("Guard chara:", brokenMap);

// ---- OUTPUT ----
// Frequency: { b: 1, a: 3, n: 2 }
// Koto ta 'a': 3
// Guard chara: { x: NaN }

// ---- UTTOR (short answer) ----
// countMap[key] = (countMap[key] || 0) + 1 — guard na dile NaN hobe.
