/* =============================================================
   06-Functions / 07-recursion / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that returns the sum of all numbers from 1 up to n.

// ---- BEKKHA (Bangla) ----
// Idea: sumUpTo(n) = n + sumUpTo(n - 1), ar sumUpTo(0) = 0 (base case).
// Prottek call nijer number ta rakhe ar baki jogar kaj chhoto call ke dey.
// Return value gulo stack unwind howar somoy jog hote hote upore othe.
// WHY: eta first example jekhane recursion sudhu print noy, value RETURN kore.
// Common bug: recursive call er samne `return` na lekha -> undefined pawa jay.

// ---- CODE ----
function sumUpTo(lastNumber) {
  if (lastNumber === 0) {
    return 0;
  }
  return lastNumber + sumUpTo(lastNumber - 1);
}

const testNumbers = [1, 3, 5, 10];
for (const testNumber of testNumbers) {
  console.log("sumUpTo(" + testNumber + ") = " + sumUpTo(testNumber));
}

// ---- OUTPUT ----
// sumUpTo(1) = 1
// sumUpTo(3) = 6
// sumUpTo(5) = 15
// sumUpTo(10) = 55

// ---- UTTOR (short answer) ----
// sumUpTo(n) = n + sumUpTo(n-1), base case sumUpTo(0) = 0.
// Recursive call er samne `return` lekha bhulle undefined ase.
