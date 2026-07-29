/* =============================================================
   04-Conditionals / 07-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a number and reports whether it is even or odd,
// and test it with positive numbers, negative numbers and zero.

// ---- BEKKHA (Bangla) ----
// Remainder operator % diye 2 diye bhag korle baki koto seta pai.
// Baki 0 hole even, na hole odd.
// Trap: negative number-e -7 % 2 hoy -1, 1 noy. Tai === 1 diye check korle bhul.
// Tai always "=== 0 hole even, na hole odd" ei niyom use koro.

// ---- CODE ----
function checkEvenOrOdd(inputNumber) {
  if (inputNumber % 2 === 0) {
    return "even";
  }
  return "odd";
}

const numbersToTest = [10, 7, 0, -4, -7];
for (const inputNumber of numbersToTest) {
  console.log("number =", inputNumber, "| remainder =", inputNumber % 2, "->", checkEvenOrOdd(inputNumber));
}

// ---- OUTPUT ----
// number = 10 | remainder = 0 -> even
// number = 7 | remainder = 1 -> odd
// number = 0 | remainder = 0 -> even
// number = -4 | remainder = -0 -> even
// number = -7 | remainder = -1 -> odd

// ---- UTTOR (short answer) ----
// number % 2 === 0 hole even, na hole odd.
// Negative-e remainder negative ashe, tai === 1 diye check korio na.
