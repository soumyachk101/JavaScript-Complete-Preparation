/* =============================================================
   05-Loops / 02-while-loop / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Collatz: start from n. If even, halve it. If odd, do 3n+1. Repeat until 1.
// Count how many steps it takes.

// ---- BEKKHA (Bangla) ----
// Ei problem-e koto step lagbe seta age theke bola ASOMBHOB — tai while-i
// ekmatro thik chhoise (for diye korte hole koto bar seta janna lagto).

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

console.log("6 theke koto step:", collatzSteps(6));

// ---- OUTPUT ----
//   step 1 -> currentNumber = 3
//   step 2 -> currentNumber = 10
//   step 3 -> currentNumber = 5
//   step 4 -> currentNumber = 16
//   step 5 -> currentNumber = 8
//   step 6 -> currentNumber = 4
//   step 7 -> currentNumber = 2
//   step 8 -> currentNumber = 1
// 6 theke koto step: 8

// ---- UTTOR (short answer) ----
// while (n !== 1) — even hole n/2, odd hole 3n+1. 6-er jonno 8 step.
