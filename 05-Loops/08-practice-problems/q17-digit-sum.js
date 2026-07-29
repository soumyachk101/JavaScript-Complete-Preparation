/* =============================================================
   05-Loops / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Find the sum of the digits of a number.

// ---- EXPLANATION ----
// Two approaches. Math approach: use % 10 to get the last digit, then
// discard it with Math.floor(n / 10), until it becomes 0. Trap: forgetting
// Math.floor leaves n with decimals, causing an infinite loop. String
// approach: String(n).split("") then map(Number) — easier to read, but
// breaks with negatives or a "." in the number.

// ---- CODE ----
let remainingNumber = 4926;
let digitSum = 0;
while (remainingNumber > 0) {
  const lastDigit = remainingNumber % 10;
  digitSum += lastDigit;
  remainingNumber = Math.floor(remainingNumber / 10);
  console.log("Digit:", lastDigit, "| remaining:", remainingNumber);
}

console.log("digit sum using math:", digitSum);

const stringSum = String(4926)
  .split("")
  .reduce((runningTotal, currentDigit) => runningTotal + Number(currentDigit), 0);
console.log("digit sum using strings:", stringSum);

// ---- OUTPUT ----
// Digit: 6 | remaining: 492
// Digit: 2 | remaining: 49
// Digit: 9 | remaining: 4
// Digit: 4 | remaining: 0
// digit sum using math: 21
// digit sum using strings: 21

// ---- ANSWER ----
// Use n % 10 to get a digit, Math.floor(n / 10) to shrink it — don't forget the floor.
