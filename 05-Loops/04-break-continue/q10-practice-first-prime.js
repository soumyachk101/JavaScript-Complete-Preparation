/* =============================================================
   05-Loops / 04-break-continue / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks if a number is prime, using break to stop
// early. Then find the first prime number greater than 100.

// ---- BEKKHA (Bangla) ----
// Prime check-e ekta divisor pele-i ar dekhar dorkar nei — sathe sathe
// return/break.
// Ar divisor sudhu sqrt(n) porjonto dekhlei hoy (i * i <= n) — karon divisor
// jora-y ashe: 36 = 2x18 = 3x12 = 6x6.

// ---- CODE ----
function isPrime(inputNumber) {
  if (inputNumber < 2) return false;

  for (let divisor = 2; divisor * divisor <= inputNumber; divisor++) {
    if (inputNumber % divisor === 0) {
      return false;                 // ekta divisor peyechi, sesh
    }
  }
  return true;
}

let candidateNumber = 101;
while (!isPrime(candidateNumber)) {
  candidateNumber++;
}

console.log("17 prime?", isPrime(17));
console.log("18 prime?", isPrime(18));
console.log("100-er por prothom prime:", candidateNumber);

// ---- OUTPUT ----
// 17 prime? true
// 18 prime? false
// 100-er por prothom prime: 101

// ---- UTTOR (short answer) ----
// divisor * divisor <= n porjonto dekho, divisor pele sathe sathe return false.
