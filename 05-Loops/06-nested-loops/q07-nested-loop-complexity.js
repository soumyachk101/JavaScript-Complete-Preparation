/* =============================================================
   05-Loops / 06-nested-loops / Q07
   ============================================================= */

// ---- QUESTION ----
// Why are nested loops slow, and how can a Set replace one?

// ---- BEKKHA (Bangla) ----
// Nested loop = O(n^2). n = 1000 hole 10 lakh bar cholé — slow.
// Set (ba object) diye khoja O(1) — tai ekta loop-e kaj sere fela jay,
// mane O(n).
// Niche duita version-er iteration count gone dekhano holo.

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

// O(n) — Set diye
let fastCheckCount = 0;
const seenNumbers = new Set();
let hasDuplicateFast = false;
for (const currentNumber of numberList) {
  fastCheckCount++;
  if (seenNumbers.has(currentNumber)) hasDuplicateFast = true;
  seenNumbers.add(currentNumber);
}

console.log("nested loop:", hasDuplicateSlow, "| koto bar check:", slowCheckCount);
console.log("Set diye   :", hasDuplicateFast, "| koto bar check:", fastCheckCount);

// ---- OUTPUT ----
// nested loop: true | koto bar check: 15
// Set diye   : true | koto bar check: 6

// ---- UTTOR (short answer) ----
// Nested loop O(n^2). Set-e "dekha hoyeche kina" rakhle O(n)-e name.
