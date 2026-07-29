/* =============================================================
   05-Loops / 02-while-loop / Q05
   ============================================================= */

// ---- QUESTION ----
// Count how many digits a number has, using a while loop.

// ---- EXPLANATION ----
// Repeatedly divide the number by 10 (using Math.floor); the number of
// divisions needed to reach 0 is the digit count.
// This is a perfect case for while — we don't know in advance how many
// times the loop will run.
// 0 needs a separate check, otherwise it would give an answer of 0.

// ---- CODE ----
function countDigits(inputNumber) {
  let remainingNumber = Math.abs(inputNumber);
  if (remainingNumber === 0) return 1;

  let digitCount = 0;
  while (remainingNumber > 0) {
    remainingNumber = Math.floor(remainingNumber / 10);
    digitCount++;
  }
  return digitCount;
}

console.log("12345 ->", countDigits(12345));
console.log("7 ->", countDigits(7));
console.log("0 ->", countDigits(0));
console.log("-450 ->", countDigits(-450));

// ---- OUTPUT ----
// 12345 -> 5
// 7 -> 1
// 0 -> 1
// -450 -> 3

// ---- ANSWER ----
// while (n > 0) { n = Math.floor(n / 10); count++; } — with a separate check for 0.
