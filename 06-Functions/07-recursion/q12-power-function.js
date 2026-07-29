/* =============================================================
   06-Functions / 07-recursion / Q12
   ============================================================= */

// ---- QUESTION ----
// Write a recursive power function that computes baseNumber raised to exponentNumber.

// ---- EXPLANATION ----
// Rule: power(base, exp) = base * power(base, exp - 1), and power(base, 0) = 1.
// The base case must be 0, because any number raised to the power 0 is 1.
// In the fast version, if exp is even, squaring power(base, exp/2) reduces the number of calls a lot.
// WHY: this shows the same problem can have different recursive breakdowns.
// Common bug: keeping the base case as `exp === 1` -> passing exp = 0 causes infinite recursion.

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

// ---- ANSWER ----
// power(base, exp) = base * power(base, exp-1), base case exp === 0 -> 1.
// Halving even exponents brings the call count down to log(n).
