/* =============================================================
   05-Loops / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Print all prime numbers from 1 to 30 using nested loops.

// ---- BEKKHA (Bangla) ----
// Bahirer loop protita number ney, bhitorer loop tar factor khoje.
// Trap: bhitorer loop-e break dile shudhu BHITORER loop thame, bahirer
// cholte thake — seta amra chai-o. Kintu "prime kina" mone rakhar jonno
// ekta flag variable lage, ar seta protita number-er suru-te reset korte
// hobe.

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

console.log("2 theke 30 er prime:", primeList.join(", "));
console.log("Koto gulo prime:", primeList.length);

// ---- OUTPUT ----
// 2 theke 30 er prime: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29
// Koto gulo prime: 10

// ---- UTTOR (short answer) ----
// Flag variable protita number-er suru-te reset koro; break shudhu bhitorer loop thamay.
