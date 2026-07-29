/* =============================================================
   06-Functions / 07-recursion / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that returns the sum of all digits of a positive integer.

// ---- EXPLANATION ----
// The last digit is found with `number % 10`, and the rest of the number with `Math.floor(number / 10)`.
// So sumOfDigits(n) = (n % 10) + sumOfDigits(Math.floor(n / 10)).
// Base case: when the number is 0, there are no more digits, so return 0.
// WHY: here recursion works purely with math, without any string conversion.
// Common bug: forgetting Math.floor and just using `/ 10` -> decimals appear and recursion never stops.

// ---- CODE ----
function sumOfDigits(inputNumber) {
  if (inputNumber === 0) {
    return 0;
  }
  const lastDigit = inputNumber % 10;
  const remainingNumber = Math.floor(inputNumber / 10);
  return lastDigit + sumOfDigits(remainingNumber);
}

const numberList = [7, 42, 999, 12345];
for (const numberValue of numberList) {
  console.log("sumOfDigits(" + numberValue + ") = " + sumOfDigits(numberValue));
}

// ---- OUTPUT ----
// sumOfDigits(7) = 7
// sumOfDigits(42) = 6
// sumOfDigits(999) = 27
// sumOfDigits(12345) = 15

// ---- ANSWER ----
// sumOfDigits(n) = n % 10 + sumOfDigits(Math.floor(n / 10)), base case 0 -> 0.
// Without Math.floor, decimals appear and recursion never stops.
