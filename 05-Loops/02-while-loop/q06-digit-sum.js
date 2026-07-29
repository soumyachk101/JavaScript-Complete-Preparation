/* =============================================================
   05-Loops / 02-while-loop / Q06
   ============================================================= */

// ---- QUESTION ----
// Find the sum of the digits of a number (1234 -> 1+2+3+4 = 10).

// ---- EXPLANATION ----
// Two steps each time:
//   n % 10              -> gives the last digit
//   Math.floor(n / 10)  -> removes the last digit
// Repeating these two steps gets every digit.

// ---- CODE ----
function sumOfDigits(inputNumber) {
  let remainingNumber = Math.abs(inputNumber);
  let digitSum = 0;

  while (remainingNumber > 0) {
    const lastDigit = remainingNumber % 10;
    digitSum += lastDigit;
    console.log("  found digit:", lastDigit, "| sum now:", digitSum);
    remainingNumber = Math.floor(remainingNumber / 10);
  }

  return digitSum;
}

console.log("digit sum of 1234:", sumOfDigits(1234));

// ---- OUTPUT ----
//   found digit: 4 | sum now: 4
//   found digit: 3 | sum now: 7
//   found digit: 2 | sum now: 9
//   found digit: 1 | sum now: 10
// digit sum of 1234: 10

// ---- ANSWER ----
// Use n % 10 to get the last digit, Math.floor(n / 10) to remove it.
