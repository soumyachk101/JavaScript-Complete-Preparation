/* =============================================================
   05-Loops / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Find two numbers in an array that add up to a target value.

// ---- EXPLANATION ----
// Simple approach: nested loop, check every pair — O(n^2). Smarter
// approach: in a single pass, keep previously seen numbers in a Map and
// each time check if "target - current" was already seen — O(n). Trap:
// the inner loop must start at currentIndex + 1, otherwise the same
// element would be added to itself.

// ---- CODE ----
const numberList = [2, 7, 11, 15, 3];
const targetSum = 18;

// Approach 1: nested loop
for (let firstIndex = 0; firstIndex < numberList.length; firstIndex++) {
  for (let secondIndex = firstIndex + 1; secondIndex < numberList.length; secondIndex++) {
    if (numberList[firstIndex] + numberList[secondIndex] === targetSum) {
      console.log("nested loop found:", numberList[firstIndex], "+", numberList[secondIndex]);
    }
  }
}

// Approach 2: single pass using a Map
const seenIndexMap = new Map();
for (let currentIndex = 0; currentIndex < numberList.length; currentIndex++) {
  const neededValue = targetSum - numberList[currentIndex];
  if (seenIndexMap.has(neededValue)) {
    console.log("Map found indexes:", seenIndexMap.get(neededValue), currentIndex);
  }
  seenIndexMap.set(numberList[currentIndex], currentIndex);
}

// ---- OUTPUT ----
// nested loop found: 7 + 11
// nested loop found: 15 + 3
// Map found indexes: 1 2
// Map found indexes: 3 4

// ---- ANSWER ----
// Nested loop is O(n^2), a single pass with a Map is O(n) — check if "target - current" was already seen.
