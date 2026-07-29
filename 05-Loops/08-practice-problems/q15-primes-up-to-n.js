/* =============================================================
   05-Loops / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Print all prime numbers from 1 to 30 using nested loops.

// ---- EXPLANATION ----
// The outer loop takes each number, the inner loop looks for its factors.
// Trap: break inside the inner loop only stops the INNER loop, the outer
// one keeps going — which is exactly what we want. But you need a flag
// variable to remember "is this prime", and it must be reset at the start
// of each number.

// ---- CODE ----
const primeList = [];

for (let candidateNumber = 2; candidateNumber <= 30; candidateNumber++) {
  let isPrime = true;
  for (let divisor = 2; divisor * divisor <= candidateNumber; divisor++) {
    if (candidateNumber % divisor === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) primeList.push(candidateNumber);
}

console.log("Primes from 2 to 30:", primeList.join(", "));
console.log("How many primes:", primeList.length);

// ---- OUTPUT ----
// Primes from 2 to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29
// How many primes: 10

// ---- ANSWER ----
// Reset the flag variable at the start of each number; break only stops the inner loop.
