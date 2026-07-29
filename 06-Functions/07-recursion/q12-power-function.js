/* =============================================================
   06-Functions / 07-recursion / Q12
   ============================================================= */

// ---- QUESTION ----
// Write a recursive power function that computes baseNumber raised to exponentNumber.

// ---- BEKKHA (Bangla) ----
// Rule: power(base, exp) = base * power(base, exp - 1), ar power(base, 0) = 1.
// Base case 0 hote hobe, karon jekono sonkhar 0 power holo 1.
// Fast version e exp even hole power(base, exp/2) er square nile call onek kome jay.
// WHY: eta dekhay ekei problem er alada alada recursive breakdown thakte pare.
// Common bug: base case `exp === 1` rakha -> exp = 0 dile infinite recursion.

// ---- CODE ----
function powerOf(baseNumber, exponentNumber) {
  if (exponentNumber === 0) {
    return 1;
  }
  return baseNumber * powerOf(baseNumber, exponentNumber - 1);
}

let fastCallCount = 0;
function fastPowerOf(baseNumber, exponentNumber) {
  fastCallCount++;
  if (exponentNumber === 0) {
    return 1;
  }
  if (exponentNumber % 2 === 0) {
    const halfPower = fastPowerOf(baseNumber, exponentNumber / 2);
    return halfPower * halfPower;
  }
  return baseNumber * fastPowerOf(baseNumber, exponentNumber - 1);
}

console.log("powerOf(2, 0) = " + powerOf(2, 0));
console.log("powerOf(2, 5) = " + powerOf(2, 5));
console.log("powerOf(3, 4) = " + powerOf(3, 4));
console.log("fastPowerOf(2, 16) = " + fastPowerOf(2, 16));
console.log("fastPowerOf used only " + fastCallCount + " calls instead of 17");

// ---- OUTPUT ----
// powerOf(2, 0) = 1
// powerOf(2, 5) = 32
// powerOf(3, 4) = 81
// fastPowerOf(2, 16) = 65536
// fastPowerOf used only 6 calls instead of 17

// ---- UTTOR (short answer) ----
// power(base, exp) = base * power(base, exp-1), base case exp === 0 -> 1.
// Even exponent half kore korle call sonkha log(n) hoye jay.
