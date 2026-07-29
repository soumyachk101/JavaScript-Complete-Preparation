/* =============================================================
   05-Loops / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Check whether a number is prime.

// ---- EXPLANATION ----
// A prime number is only divisible by 1 and itself. Nothing below 2 is
// prime, so add that guard first (1 is NOT prime — this trips everyone
// up). The loop doesn't need to go all the way to n, only up to sqrt(n) —
// because any larger factor would already have a smaller matching factor.
// This greatly reduces the work.

// ---- CODE ----
function isPrimeNumber(inputNumber) {
  if (inputNumber < 2) return false;
  for (let divisor = 2; divisor * divisor <= inputNumber; divisor++) {
    if (inputNumber % divisor === 0) return false;
  }
  return true;
}

console.log("Is 1 prime?", isPrimeNumber(1));
console.log("Is 2 prime?", isPrimeNumber(2));
console.log("Is 9 prime?", isPrimeNumber(9));
console.log("Is 29 prime?", isPrimeNumber(29));
console.log("Is 100 prime?", isPrimeNumber(100));

// ---- OUTPUT ----
// Is 1 prime? false
// Is 2 prime? true
// Is 9 prime? false
// Is 29 prime? true
// Is 100 prime? false

// ---- ANSWER ----
// Nothing below 2 is prime; only loop up to sqrt(n) (divisor * divisor <= n).
