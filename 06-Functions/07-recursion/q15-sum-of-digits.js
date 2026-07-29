/* =============================================================
   06-Functions / 07-recursion / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that returns the sum of all digits of a positive integer.

// ---- BEKKHA (Bangla) ----
// Sesh digit pai `number % 10` diye, ar baki number pai `Math.floor(number / 10)` diye.
// Tai sumOfDigits(n) = (n % 10) + sumOfDigits(Math.floor(n / 10)).
// Base case: number 0 hole ar kono digit nei, tai 0 return kore.
// WHY: ekhane recursion string conversion chhara sudhu math diye kaj korche.
// Common bug: Math.floor bhule sudhu `/ 10` kora -> decimal ase ar recursion thame na.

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

// ---- UTTOR (short answer) ----
// sumOfDigits(n) = n % 10 + sumOfDigits(Math.floor(n / 10)), base case 0 -> 0.
// Math.floor na dile decimal ese recursion kokhono thambe na.
