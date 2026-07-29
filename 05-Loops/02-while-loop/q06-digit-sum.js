/* =============================================================
   05-Loops / 02-while-loop / Q06
   ============================================================= */

// ---- QUESTION ----
// Find the sum of the digits of a number (1234 -> 1+2+3+4 = 10).

// ---- BEKKHA (Bangla) ----
// Duita step prottek bar:
//   n % 10       -> shesher digit dey
//   Math.floor(n / 10) -> shesher digit sore jay
// Ei duita bar bar korle sob digit pawa jay.

// ---- CODE ----
function sumOfDigits(inputNumber) {
  let remainingNumber = Math.abs(inputNumber);
  let digitSum = 0;

  while (remainingNumber > 0) {
    const lastDigit = remainingNumber % 10;
    digitSum += lastDigit;
    console.log("  digit paoa gelo:", lastDigit, "| ekhon sum:", digitSum);
    remainingNumber = Math.floor(remainingNumber / 10);
  }

  return digitSum;
}

console.log("1234-er digit sum:", sumOfDigits(1234));

// ---- OUTPUT ----
//   digit paoa gelo: 4 | ekhon sum: 4
//   digit paoa gelo: 3 | ekhon sum: 7
//   digit paoa gelo: 2 | ekhon sum: 9
//   digit paoa gelo: 1 | ekhon sum: 10
// 1234-er digit sum: 10

// ---- UTTOR (short answer) ----
// n % 10 diye shesh digit nao, Math.floor(n / 10) diye ta sorao.
