/* =============================================================
   05-Loops / 02-while-loop / Q07
   ============================================================= */

// ---- QUESTION ----
// Reverse a number using a while loop (12345 -> 54321).

// ---- BEKKHA (Bangla) ----
// reversedNumber = reversedNumber * 10 + lastDigit
// Prottek bar age-r result-ke 10 diye gun kori (ekta ghor sore jay), tarpor
// notun digit boshai.

// ---- CODE ----
function reverseNumber(inputNumber) {
  let remainingNumber = inputNumber;
  let reversedNumber = 0;

  while (remainingNumber > 0) {
    const lastDigit = remainingNumber % 10;
    reversedNumber = reversedNumber * 10 + lastDigit;
    remainingNumber = Math.floor(remainingNumber / 10);
    console.log("  reversedNumber ekhon:", reversedNumber);
  }

  return reversedNumber;
}

console.log("uttor:", reverseNumber(1234));

// ---- OUTPUT ----
//   reversedNumber ekhon: 4
//   reversedNumber ekhon: 43
//   reversedNumber ekhon: 432
//   reversedNumber ekhon: 4321
// uttor: 4321

// ---- UTTOR (short answer) ----
// reversed = reversed * 10 + (n % 10), tarpor n = Math.floor(n / 10).
