/* =============================================================
   04-Conditionals / 07-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Write a function that takes a number and reports whether it is even or odd,
// and test it with positive numbers, negative numbers and zero.

// ---- EXPLANATION ----
// The remainder operator % tells you what's left after dividing by 2.
// If the remainder is 0, it's even, otherwise it's odd.
// Trap: for a negative number, `-7 % 2` gives -1, not 1. So checking `=== 1` is wrong.
// Always use the rule "=== 0 means even, otherwise odd".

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

// ---- ANSWER ----
// If number % 2 === 0, it's even, otherwise it's odd.
// A negative number's remainder comes out negative, so don't check with === 1.
