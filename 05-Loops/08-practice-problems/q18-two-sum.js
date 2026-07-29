/* =============================================================
   05-Loops / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Find two numbers in an array that add up to a target value.

// ---- BEKKHA (Bangla) ----
// Sohoj upay: nested loop, protita jora check koro — O(n^2). Chalak upay:
// ek pass-e ekta Map-e ager dekha number gulo rakho ar protibar khojo
// "target - current" age dekhechi kina — O(n). Trap: bhitorer loop
// currentIndex + 1 theke suru korte hobe, na hole ek-i element nijer sathe
// jog hoye jabe.

// ---- CODE ----
const numberList = [2, 7, 11, 15, 3];
const targetSum = 18;

// Upay 1: nested loop
for (let firstIndex = 0; firstIndex < numberList.length; firstIndex++) {
  for (let secondIndex = firstIndex + 1; secondIndex < numberList.length; secondIndex++) {
    if (numberList[firstIndex] + numberList[secondIndex] === targetSum) {
      console.log("Nested loop pelo:", numberList[firstIndex], "+", numberList[secondIndex]);
    }
  }
}

// Upay 2: Map diye ek pass
const seenIndexMap = new Map();
for (let currentIndex = 0; currentIndex < numberList.length; currentIndex++) {
  const neededValue = targetSum - numberList[currentIndex];
  if (seenIndexMap.has(neededValue)) {
    console.log("Map diye pelo index:", seenIndexMap.get(neededValue), currentIndex);
  }
  seenIndexMap.set(numberList[currentIndex], currentIndex);
}

// ---- OUTPUT ----
// Nested loop pelo: 7 + 11
// Nested loop pelo: 15 + 3
// Map diye pelo index: 1 2
// Map diye pelo index: 3 4

// ---- UTTOR (short answer) ----
// Nested loop O(n^2), Map diye ek pass O(n) — "target - current" age dekhechi kina khojo.
