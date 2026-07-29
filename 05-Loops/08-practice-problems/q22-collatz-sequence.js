/* =============================================================
   05-Loops / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Print the Collatz sequence for a number until it reaches 1.

// ---- EXPLANATION ----
// Rule: if even, divide by 2; if odd, do 3n + 1. Every number eventually
// reaches 1 (unproven, but no counterexample has ever been found). This is
// a perfect case for a while loop, since you can't know the number of
// steps in advance. Trap: without a safety counter, a wrong condition
// could cause an infinite loop.

// ---- CODE ----
let currentNumber = 6;
const sequenceList = [currentNumber];
let stepCount = 0;

while (currentNumber !== 1 && stepCount < 1000) {
  currentNumber = currentNumber % 2 === 0 ? currentNumber / 2 : 3 * currentNumber + 1;
  sequenceList.push(currentNumber);
  stepCount++;
}

console.log("Sequence:", sequenceList.join(" -> "));
console.log("Steps taken:", stepCount);

// ---- OUTPUT ----
// Sequence: 6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1
// Steps taken: 8

// ---- ANSWER ----
// Even -> n/2, odd -> 3n+1; steps are unknown, so use while with a safety counter.
