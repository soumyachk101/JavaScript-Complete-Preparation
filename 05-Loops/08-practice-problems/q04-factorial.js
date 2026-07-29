/* =============================================================
   05-Loops / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Calculate the factorial of a number using a loop.

// ---- BEKKHA (Bangla) ----
// Factorial = 1 theke n porjonto sob gun. Sum-er khetre accumulator 0
// diye suru koro, kintu gun-er khetre 1 diye — 0 dile sob kichu 0 hoye
// jabe. Ei ekta trap. Ar 0! = 1 (niyom), loop cholei na tai 1-i thake.
// Boro number-e (21 er upor) result imprecise hoye jay, tokhon BigInt lage.

// ---- CODE ----
function calculateFactorial(inputNumber) {
  let productResult = 1;
  for (let multiplier = 2; multiplier <= inputNumber; multiplier++) {
    productResult *= multiplier;
  }
  return productResult;
}

console.log("5! =", calculateFactorial(5));
console.log("0! =", calculateFactorial(0));
console.log("1! =", calculateFactorial(1));
console.log("10! =", calculateFactorial(10));

// ---- OUTPUT ----
// 5! = 120
// 0! = 1
// 1! = 1
// 10! = 3628800

// ---- UTTOR (short answer) ----
// Gun-er accumulator 1 theke suru koro; 0! ar 1! dutoi 1 hoy.
