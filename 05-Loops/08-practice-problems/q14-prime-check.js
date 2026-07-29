/* =============================================================
   05-Loops / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Check whether a number is prime.

// ---- BEKKHA (Bangla) ----
// Prime mane shudhu 1 ar nijer diye bhag jay. 2-er niche kono prime nei,
// tai age sei guard dao (1 prime NA — ei trap-e sobai pore). Loop-e
// n porjonto jaoyar dorkar nei, sqrt(n) porjonto gelei hoy — karon boro
// factor thakle tar jora choto factor age-i pawa jeto. Ete kaj onek kome jay.

// ---- CODE ----
function isPrimeNumber(inputNumber) {
  if (inputNumber < 2) return false;
  for (let divisor = 2; divisor * divisor <= inputNumber; divisor++) {
    if (inputNumber % divisor === 0) return false;
  }
  return true;
}

console.log("1 prime?", isPrimeNumber(1));
console.log("2 prime?", isPrimeNumber(2));
console.log("9 prime?", isPrimeNumber(9));
console.log("29 prime?", isPrimeNumber(29));
console.log("100 prime?", isPrimeNumber(100));

// ---- OUTPUT ----
// 1 prime? false
// 2 prime? true
// 9 prime? false
// 29 prime? true
// 100 prime? false

// ---- UTTOR (short answer) ----
// 2-er niche prime nei; loop shudhu sqrt(n) porjonto chalao (divisor * divisor <= n).
