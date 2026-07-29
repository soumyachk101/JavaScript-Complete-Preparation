/* =============================================================
   05-Loops / 02-while-loop / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Collatz: start from n. If even, halve it. If odd, do 3n+1. Repeat until 1.
// Count how many steps it takes.

// ---- EXPLANATION ----
// For this problem, it's IMPOSSIBLE to know in advance how many steps it
// will take — so while is the only right choice (a for loop would require
// knowing the count beforehand).

// ---- CODE ----
function collatzSteps(startNumber) {
  let currentNumber = startNumber;
  let stepCount = 0;

  while (currentNumber !== 1) {
    if (currentNumber % 2 === 0) {
      currentNumber = currentNumber / 2;
    } else {
      currentNumber = 3 * currentNumber + 1;
    }
    stepCount++;
    console.log("  step", stepCount, "-> currentNumber =", currentNumber);
  }

  return stepCount;
}

console.log("steps starting from 6:", collatzSteps(6));

// ---- OUTPUT ----
//   step 1 -> currentNumber = 3
//   step 2 -> currentNumber = 10
//   step 3 -> currentNumber = 5
//   step 4 -> currentNumber = 16
//   step 5 -> currentNumber = 8
//   step 6 -> currentNumber = 4
//   step 7 -> currentNumber = 2
//   step 8 -> currentNumber = 1
// steps starting from 6: 8

// ---- ANSWER ----
// while (n !== 1) — if even, n/2; if odd, 3n+1. For 6, it takes 8 steps.
