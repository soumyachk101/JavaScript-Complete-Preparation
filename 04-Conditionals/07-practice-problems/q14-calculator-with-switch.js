/* =============================================================
   04-Conditionals / 07-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Build a simple calculator that takes two numbers and an operator, using a
// switch, and guards against division by zero.

// ---- EXPLANATION ----
// Since the operator comes from a fixed set, using a switch is the clearest approach.
// The divide case needs a separate guard, because JS gives `5 / 0` -> Infinity, not an error.
// That Infinity would silently move into the next calculation, so catch it beforehand.
// The default case catches an unknown operator.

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
console.log("without a guard, 10 / 0 would be ->", 10 / 0);

// ---- OUTPUT ----
// 10 + 5 = 15
// 10 - 5 = 5
// 10 * 5 = 50
// 10 / 4 = 2.5
// 10 / 0 = cannot divide by zero
// 10 % 3 = 1
// 10 ^ 2 = unknown operator
// without a guard, 10 / 0 would be -> Infinity

// ---- ANSWER ----
// Use a switch for the operator, and guard with secondNumber === 0 before dividing.
// JS doesn't error on 10 / 0, it gives Infinity.
