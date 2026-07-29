/* =============================================================
   05-Loops / 08-practice-problems / Q21
   ============================================================= */

// ---- QUESTION ----
// Find the GCD (greatest common divisor) of two numbers with a loop.

// ---- EXPLANATION ----
// Euclid's rule: gcd(a, b) = gcd(b, a % b), until b becomes zero. Then a is
// the answer. This is much faster than trying every divisor up to the
// smaller number. Trap: during the swap you could lose the old value, so
// keep a temporary variable. Also, gcd(n, 0) = n.

// ---- CODE ----
function findGreatestCommonDivisor(firstNumber, secondNumber) {
  let workingFirst = Math.abs(firstNumber);
  let workingSecond = Math.abs(secondNumber);
  while (workingSecond !== 0) {
    const remainderValue = workingFirst % workingSecond;
    console.log("gcd(" + workingFirst + ", " + workingSecond + ") -> remainder " + remainderValue);
    workingFirst = workingSecond;
    workingSecond = remainderValue;
  }
  return workingFirst;
}

console.log("GCD(48, 18) =", findGreatestCommonDivisor(48, 18));
console.log("GCD(7, 0) =", findGreatestCommonDivisor(7, 0));

// ---- OUTPUT ----
// gcd(48, 18) -> remainder 12
// gcd(18, 12) -> remainder 6
// gcd(12, 6) -> remainder 0
// GCD(48, 18) = 6
// GCD(7, 0) = 7

// ---- ANSWER ----
// while (b !== 0) { [a, b] = [b, a % b] } — at the end, a is the GCD.
