/* =============================================================
   05-Loops / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Find the GCD (greatest common divisor) of two numbers with a loop.

// ---- BEKKHA (Bangla) ----
// Euclid-er niyom: gcd(a, b) = gcd(b, a % b), joto khon na b zero hoy.
// Tokhon a-i answer. Eta 1 theke choto number porjonto sob divisor try
// korar cheye onek fast. Trap: swap-er somoy purano value hariye jete
// pare, tai temporary variable rakho. Ar gcd(n, 0) = n.

// ---- CODE ----
function findGreatestCommonDivisor(firstNumber, secondNumber) {
  let workingFirst = Math.abs(firstNumber);
  let workingSecond = Math.abs(secondNumber);
  while (workingSecond !== 0) {
    const remainderValue = workingFirst % workingSecond;
    console.log("gcd(" + workingFirst + ", " + workingSecond + ") -> baki " + remainderValue);
    workingFirst = workingSecond;
    workingSecond = remainderValue;
  }
  return workingFirst;
}

console.log("GCD(48, 18) =", findGreatestCommonDivisor(48, 18));
console.log("GCD(7, 0) =", findGreatestCommonDivisor(7, 0));

// ---- OUTPUT ----
// gcd(48, 18) -> baki 12
// gcd(18, 12) -> baki 6
// gcd(12, 6) -> baki 0
// GCD(48, 18) = 6
// GCD(7, 0) = 7

// ---- UTTOR (short answer) ----
// while (b !== 0) { [a, b] = [b, a % b] } — sesh-e a-i GCD.
