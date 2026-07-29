/* =============================================================
   04-Conditionals / 07-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Build a simple calculator that takes two numbers and an operator, using a
// switch, and guards against division by zero.

// ---- BEKKHA (Bangla) ----
// Operator ekta fixed set theke ashe, tai switch use kora sob theke porishkar.
// Divide-er case-e alada guard lagbe, karon JS 5 / 0 -> Infinity dey, error noy.
// Sei Infinity chup kore porer hisheb-e chole jay, tai age dhore felo.
// default case unknown operator dhorbe.

// ---- CODE ----
function calculate(firstNumber, operatorSymbol, secondNumber) {
  switch (operatorSymbol) {
    case "+":
      return firstNumber + secondNumber;
    case "-":
      return firstNumber - secondNumber;
    case "*":
      return firstNumber * secondNumber;
    case "/":
      if (secondNumber === 0) {
        return "cannot divide by zero";
      }
      return firstNumber / secondNumber;
    case "%":
      if (secondNumber === 0) {
        return "cannot take remainder by zero";
      }
      return firstNumber % secondNumber;
    default:
      return "unknown operator";
  }
}

const testCases = [
  [10, "+", 5],
  [10, "-", 5],
  [10, "*", 5],
  [10, "/", 4],
  [10, "/", 0],
  [10, "%", 3],
  [10, "^", 2],
];

for (const testCase of testCases) {
  console.log(testCase[0], testCase[1], testCase[2], "=", calculate(testCase[0], testCase[1], testCase[2]));
}
console.log("guard chhara 10 / 0 hoto ->", 10 / 0);

// ---- OUTPUT ----
// 10 + 5 = 15
// 10 - 5 = 5
// 10 * 5 = 50
// 10 / 4 = 2.5
// 10 / 0 = cannot divide by zero
// 10 % 3 = 1
// 10 ^ 2 = unknown operator
// guard chhara 10 / 0 hoto -> Infinity

// ---- UTTOR (short answer) ----
// Operator-er jonno switch, ar divide-er age secondNumber === 0 guard rakho.
// JS 10 / 0 e error dey na, Infinity dey.
