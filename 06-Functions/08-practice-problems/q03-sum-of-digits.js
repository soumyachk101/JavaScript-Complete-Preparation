/* =============================================================
   06-Functions / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the sum of all digits of a whole number,
// and make it work for negative numbers as well.

// ---- EXPLANATION ----
// `% 10` gives the last digit, `Math.floor(n / 10)` drops that digit.
// For negative numbers, without `Math.abs()` the loop would never run at all,
// because `-907 > 0` is false.
// Common bug: writing `n / 10` and forgetting `Math.floor` -> decimals pile up
// and the loop either goes infinite or gives a wrong sum.

// ---- CODE ----
function sumOfDigits(wholeNumber) {
  let remainingNumber = Math.abs(wholeNumber);
  let digitSum = 0;

  while (remainingNumber > 0) {
    const lastDigit = remainingNumber % 10;
    digitSum = digitSum + lastDigit;
    remainingNumber = Math.floor(remainingNumber / 10);
  }
  return digitSum;
}

console.log("12345 ->", sumOfDigits(12345));
console.log("-907 ->", sumOfDigits(-907));
console.log("0 ->", sumOfDigits(0));
console.log("99999 ->", sumOfDigits(99999));

// ---- OUTPUT ----
// 12345 -> 15
// -907 -> 16
// 0 -> 0
// 99999 -> 45

// ---- ANSWER ----
// Extract digits with modulo 10, shrink with floor division, and keep summing.
// Without Math.abs, a negative input would give an answer of 0.
