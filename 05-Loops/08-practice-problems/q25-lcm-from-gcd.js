/* =============================================================
   05-Loops / 08-practice-problems / Q25
   ============================================================= */

// ---- QUESTION ----
// Practice: find the LCM of two numbers, reusing the GCD function.

// ---- BEKKHA (Bangla) ----
// LCM = (a * b) / gcd(a, b). Notun loop lekhar dorkar nei — age lekha GCD
// take-i kaje lagao, eta programming-er asol obhyash: purano jinis reuse
// koro. Trap: a ba b zero hole gcd 0 hoye jay ar bhag korle NaN ashe,
// tai age guard dao.

// ---- CODE ----
function findGreatestCommonDivisor(firstNumber, secondNumber) {
  let workingFirst = Math.abs(firstNumber);
  let workingSecond = Math.abs(secondNumber);
  while (workingSecond !== 0) {
    const remainderValue = workingFirst % workingSecond;
    workingFirst = workingSecond;
    workingSecond = remainderValue;
  }
  return workingFirst;
}

function findLeastCommonMultiple(firstNumber, secondNumber) {
  if (firstNumber === 0 || secondNumber === 0) return 0;
  return Math.abs(firstNumber * secondNumber) / findGreatestCommonDivisor(firstNumber, secondNumber);
}

console.log("GCD(12, 18) =", findGreatestCommonDivisor(12, 18));
console.log("LCM(12, 18) =", findLeastCommonMultiple(12, 18));
console.log("LCM(4, 5) =", findLeastCommonMultiple(4, 5));
console.log("LCM(0, 5) guard =", findLeastCommonMultiple(0, 5));

// ---- OUTPUT ----
// GCD(12, 18) = 6
// LCM(12, 18) = 36
// LCM(4, 5) = 20
// LCM(0, 5) guard = 0

// ---- UTTOR (short answer) ----
// LCM = (a * b) / GCD(a, b); zero-r jonno guard dao na hole NaN ashbe.
