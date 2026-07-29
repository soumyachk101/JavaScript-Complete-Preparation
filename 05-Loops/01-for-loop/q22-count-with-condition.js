/* =============================================================
   05-Loops / 01-for-loop / Q22
   ============================================================= */

// ---- QUESTION ----
// Count how many numbers between 1 and 20 are divisible by 3.

// ---- EXPLANATION ----
// Keep the counter variable outside, and inside the loop use an if to check
// the condition and increment the counter.
// % (modulus) gives the remainder — 0 means it divides evenly.

// ---- CODE ----
let divisibleCount = 0;
const foundNumbers = [];

for (let number = 1; number <= 20; number++) {
  if (number % 3 === 0) {
    divisibleCount++;
    foundNumbers.push(number);
  }
}

console.log("count:", divisibleCount);
console.log("which ones:", foundNumbers);

// ---- OUTPUT ----
// count: 6
// which ones: [ 3, 6, 9, 12, 15, 18 ]

// ---- ANSWER ----
// if (number % 3 === 0) counter++ — the answer is 6.
