/* =============================================================
   05-Loops / 02-while-loop / Q07
   ============================================================= */

// ---- QUESTION ----
// Reverse a number using a while loop (12345 -> 54321).

// ---- EXPLANATION ----
// reversedNumber = reversedNumber * 10 + lastDigit
// Each time, multiply the previous result by 10 (shifting it one place),
// then place the new digit.

// ---- CODE ----
function reverseNumber(inputNumber) {
  let remainingNumber = inputNumber;
  let reversedNumber = 0;

  while (remainingNumber > 0) {
    const lastDigit = remainingNumber % 10;
    reversedNumber = reversedNumber * 10 + lastDigit;
    remainingNumber = Math.floor(remainingNumber / 10);
    console.log("  reversedNumber is now:", reversedNumber);
  }

  return reversedNumber;
}

console.log("answer:", reverseNumber(1234));

// ---- OUTPUT ----
//   reversedNumber is now: 4
//   reversedNumber is now: 43
//   reversedNumber is now: 432
//   reversedNumber is now: 4321
// answer: 4321

// ---- ANSWER ----
// reversed = reversed * 10 + (n % 10), then n = Math.floor(n / 10).
