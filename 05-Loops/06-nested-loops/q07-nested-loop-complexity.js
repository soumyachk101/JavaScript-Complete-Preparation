/* =============================================================
   05-Loops / 06-nested-loops / Q07
   ============================================================= */

// ---- QUESTION ----
// Why are nested loops slow, and how can a Set replace one?

// ---- EXPLANATION ----
// A nested loop = O(n^2). If n = 1000, it runs a million times — slow.
// Searching with a Set (or object) is O(1) — so the work can be done in one
// loop, meaning O(n).
// Below, the iteration count for both versions is measured.

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5, 2];

// O(n^2) — nested loop
let slowCheckCount = 0;
let hasDuplicateSlow = false;
for (let i = 0; i < numberList.length; i++) {
  for (let j = i + 1; j < numberList.length; j++) {
    slowCheckCount++;
    if (numberList[i] === numberList[j]) hasDuplicateSlow = true;
  }
}

// O(n) — using a Set
let fastCheckCount = 0;
const seenNumbers = new Set();
let hasDuplicateFast = false;
for (const currentNumber of numberList) {
  fastCheckCount++;
  if (seenNumbers.has(currentNumber)) hasDuplicateFast = true;
  seenNumbers.add(currentNumber);
}

console.log("nested loop:", hasDuplicateSlow, "| checks made:", slowCheckCount);
console.log("using a Set:", hasDuplicateFast, "| checks made:", fastCheckCount);

// ---- OUTPUT ----
// nested loop: true | checks made: 15
// using a Set: true | checks made: 6

// ---- ANSWER ----
// Nested loops are O(n^2). Tracking "already seen" in a Set brings it down to O(n).
