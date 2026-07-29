/* =============================================================
   06-Functions / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the sum of all digits of a whole number,
// and make it work for negative numbers as well.

// ---- BEKKHA (Bangla) ----
// `% 10` diye sesh digit pao, `Math.floor(n / 10)` diye oi digit fele dao.
// Negative number er jonno `Math.abs()` na dile loop kokhono cholbei na,
// karon `-907 > 0` false.
// Common bug: `n / 10` likhe `Math.floor` bhule jawa -> decimal jomte thake
// ar loop infinite hoye jay ba bhul sum dey.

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

// ---- UTTOR (short answer) ----
// Modulo 10 diye digit khulo, floor divide kore choto koro, jog korte thako.
// Math.abs na dile negative input e answer 0 ashbe.
