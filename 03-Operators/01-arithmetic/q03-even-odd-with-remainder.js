/* =============================================================
   03-Operators / 01-arithmetic / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you check whether a number is even or odd, and why is
// "number % 2 === 1" a bug?

// ---- EXPLANATION ----
// For even numbers, value % 2 is 0, so "value % 2 === 0" is always safe.
// For odd numbers the remainder keeps the sign of the left operand, so -3 % 2
// is -1, not 1. Testing "=== 1" therefore reports -3 as even.
// The robust odd test is "value % 2 !== 0", which works for both signs.

// ---- CODE ----
const numbersToTest = [4, 7, 0, -3, -8];

for (const currentNumber of numbersToTest) {
  const remainder = currentNumber % 2;
  const isEvenCorrect = remainder === 0;
  const isOddBuggy = remainder === 1;
  const isOddCorrect = remainder !== 0;

  console.log(
    String(currentNumber).padStart(3),
    "| remainder:", String(remainder).padStart(2),
    "| even:", String(isEvenCorrect).padEnd(5),
    "| odd (buggy === 1):", String(isOddBuggy).padEnd(5),
    "| odd (correct !== 0):", isOddCorrect
  );
}

// ---- OUTPUT ----
//   4 | remainder:  0 | even: true  | odd (buggy === 1): false | odd (correct !== 0): false
//   7 | remainder:  1 | even: false | odd (buggy === 1): true  | odd (correct !== 0): true
//   0 | remainder:  0 | even: true  | odd (buggy === 1): false | odd (correct !== 0): false
//  -3 | remainder: -1 | even: false | odd (buggy === 1): false | odd (correct !== 0): true
//  -8 | remainder:  0 | even: true  | odd (buggy === 1): false | odd (correct !== 0): false

// ---- ANSWER ----
// Use value % 2 === 0 for even and value % 2 !== 0 for odd; "=== 1" breaks on
// negative numbers.
