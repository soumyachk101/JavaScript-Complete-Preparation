/* =============================================================
   05-Loops / 04-break-continue / Q10  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Write a function that checks if a number is prime, using break to stop
// early. Then find the first prime number greater than 100.

// ---- EXPLANATION ----
// Once you find a single divisor, there's no need to check further — return
// / break immediately.
// Also, you only need to check divisors up to sqrt(n) (i * i <= n) —
// because divisors come in pairs: 36 = 2x18 = 3x12 = 6x6.

// ---- CODE ----
function isPrime(inputNumber) {
  if (inputNumber < 2) return false;

  for (let divisor = 2; divisor * divisor <= inputNumber; divisor++) {
    if (inputNumber % divisor === 0) {
      return false;                 // found a divisor, done
    }
  }
  return true;
}

let candidateNumber = 101;
while (!isPrime(candidateNumber)) {
  candidateNumber++;
}

console.log("Is 17 prime?", isPrime(17));
console.log("Is 18 prime?", isPrime(18));
console.log("first prime after 100:", candidateNumber);

// ---- OUTPUT ----
// Is 17 prime? true
// Is 18 prime? false
// first prime after 100: 101

// ---- ANSWER ----
// Check up to divisor * divisor <= n, return false immediately if a divisor is found.
