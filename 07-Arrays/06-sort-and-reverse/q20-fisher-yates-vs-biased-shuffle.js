/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q20
   ============================================================= */

// ---- QUESTION ----
// Why is sort(function () { return Math.random() - 0.5; }) a biased shuffle, and
// how does the Fisher-Yates algorithm shuffle an array fairly?

// ---- EXPLANATION ----
// A comparator is supposed to be consistent: ask it about the same pair twice and it
// must answer the same way. A random comparator breaks that contract, so the result
// depends on which pairs the engine happens to compare - and some orders come out far
// more often than others.
// Fisher-Yates is the correct algorithm: walk from the last index down, pick a random
// index between 0 and the current one, and swap. Every permutation is equally likely,
// in a single O(n) pass.
// Below, a seeded generator replaces Math.random so the counts are reproducible.
// Trap: on tiny arrays the bias is easy to miss by eye - you only see it in counts.

// ---- CODE ----
let randomSeed = 20240311;
function nextRandom() {
  randomSeed = (randomSeed * 16807) % 2147483647;
  return randomSeed / 2147483647;
}

function fisherYatesShuffle(sourceList) {
  const shuffled = [...sourceList];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const pickIndex = Math.floor(nextRandom() * (index + 1));
    const holder = shuffled[index];
    shuffled[index] = shuffled[pickIndex];
    shuffled[pickIndex] = holder;
  }
  return shuffled;
}

function biasedShuffle(sourceList) {
  return [...sourceList].sort(function () {
    return nextRandom() - 0.5;
  });
}

const cards = ["A", "B", "C"];
const trialCount = 60000;

function countPositions(shuffleFunction) {
  const counts = { A: [0, 0, 0], B: [0, 0, 0], C: [0, 0, 0] };
  for (let trial = 0; trial < trialCount; trial++) {
    const result = shuffleFunction(cards);
    for (let slot = 0; slot < result.length; slot++) {
      counts[result[slot]][slot]++;
    }
  }
  return counts;
}

console.log("Step 1 - original cards ->", cards);
console.log("Step 2 - fair share per slot over", trialCount, "runs ->", trialCount / 3);

const fairCounts = countPositions(fisherYatesShuffle);
console.log("Step 3 - Fisher-Yates, card A landed at slot 0/1/2 ->", fairCounts.A);
console.log("Step 4 - Fisher-Yates, card B landed at slot 0/1/2 ->", fairCounts.B);
console.log("Step 5 - Fisher-Yates, card C landed at slot 0/1/2 ->", fairCounts.C);

const skewedCounts = countPositions(biasedShuffle);
console.log("Step 6 - random comparator, card A slot 0/1/2 ->", skewedCounts.A);
console.log("Step 7 - random comparator, card B slot 0/1/2 ->", skewedCounts.B);
console.log("Step 8 - random comparator, card C slot 0/1/2 ->", skewedCounts.C);

const worstFairGap = Math.max(...fairCounts.A.map(function (count) {
  return Math.abs(count - trialCount / 3);
}));
const worstSkewGap = Math.max(...skewedCounts.A.map(function (count) {
  return Math.abs(count - trialCount / 3);
}));
console.log("Step 9 - biggest drift from fair, Fisher-Yates ->", worstFairGap);
console.log("Step 10 - biggest drift from fair, random comparator ->", worstSkewGap);

const shuffledOnce = fisherYatesShuffle(cards);
console.log("Step 11 - shuffle keeps every element ->", shuffledOnce.length === cards.length);
console.log("Step 12 - and the same value set ->", [...shuffledOnce].sort().join(",") === "A,B,C");
console.log("Step 13 - original list never moved ->", cards);

// ---- OUTPUT ----
// Step 1 - original cards -> [ 'A', 'B', 'C' ]
// Step 2 - fair share per slot over 60000 runs -> 20000
// Step 3 - Fisher-Yates, card A landed at slot 0/1/2 -> [ 20046, 19925, 20029 ]
// Step 4 - Fisher-Yates, card B landed at slot 0/1/2 -> [ 20115, 20085, 19800 ]
// Step 5 - Fisher-Yates, card C landed at slot 0/1/2 -> [ 19839, 19990, 20171 ]
// Step 6 - random comparator, card A slot 0/1/2 -> [ 26209, 11088, 22703 ]
// Step 7 - random comparator, card B slot 0/1/2 -> [ 11159, 41532, 7309 ]
// Step 8 - random comparator, card C slot 0/1/2 -> [ 22632, 7380, 29988 ]
// Step 9 - biggest drift from fair, Fisher-Yates -> 75
// Step 10 - biggest drift from fair, random comparator -> 8912
// Step 11 - shuffle keeps every element -> true
// Step 12 - and the same value set -> true
// Step 13 - original list never moved -> [ 'A', 'B', 'C' ]

// ---- ANSWER ----
// A random comparator is inconsistent, so sort() produces some permutations much more
// often than others. Fisher-Yates swaps backwards with a fresh random index and is fair.
