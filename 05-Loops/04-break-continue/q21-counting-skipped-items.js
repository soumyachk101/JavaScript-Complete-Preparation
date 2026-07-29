/* =============================================================
   05-Loops / 04-break-continue / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you count how many items a continue skipped?

// ---- EXPLANATION ----
// Keep a counter outside the loop and increase it on the line just before each
// continue. The increase has to come before the continue, because continue jumps
// away instantly and anything written after it in that branch never runs.
// If several different guards can skip an item, either increase the same counter
// in each guard or keep one counter per reason for a clearer report.
// Real-world use: telling the user how many rows an import job ignored and why.

// ---- CODE ----
const rawScoreList = [45, null, 78, "abc", 92, null, 61];
let skippedEmptyCount = 0;
let skippedNotNumberCount = 0;
let acceptedTotal = 0;

for (const currentScore of rawScoreList) {
  if (currentScore === null) {
    skippedEmptyCount++;
    continue;
  }
  if (typeof currentScore !== "number") {
    skippedNotNumberCount++;
    continue;
  }
  acceptedTotal += currentScore;
}

console.log("skipped because empty:", skippedEmptyCount);
console.log("skipped because not a number:", skippedNotNumberCount);
console.log("total of accepted scores:", acceptedTotal);

// ---- OUTPUT ----
// skipped because empty: 2
// skipped because not a number: 1
// total of accepted scores: 276

// ---- ANSWER ----
// Increase a counter on the line before continue, since any code written after
// continue in that branch is never reached.
