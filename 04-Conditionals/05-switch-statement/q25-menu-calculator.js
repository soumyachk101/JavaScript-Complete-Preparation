/* =============================================================
   04-Conditionals / 05-switch-statement / Q25
   ============================================================= */

// ---- QUESTION ----
// Write a small menu driven calculator that uses a switch on the operator symbol
// and also handles divide by zero and unknown operators.

// ---- EXPLANATION ----
// A calculator is a classic switch example: switching on the operator symbol.
// Using return in each case means no break is needed, keeping the code short.
// Don't forget the edge cases -> divide by zero and unknown operators.
// Without checking for 0 in division, JS gives Infinity instead of an error.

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
        return "error: cannot divide by zero";
      }
      return firstNumber / secondNumber;
    case "%":
      return firstNumber % secondNumber;
    default:
      return "error: unknown operator " + operatorSymbol;
  }
}

const menuInputs = [
  [12, "+", 3],
  [12, "-", 3],
  [12, "*", 3],
  [12, "/", 3],
  [12, "/", 0],
  [12, "%", 5],
  [12, "^", 2]
];

for (const [firstNumber, operatorSymbol, secondNumber] of menuInputs) {
  console.log(firstNumber, operatorSymbol, secondNumber, "=", calculate(firstNumber, operatorSymbol, secondNumber));
}

// ---- OUTPUT ----
// 12 + 3 = 15
// 12 - 3 = 9
// 12 * 3 = 36
// 12 / 3 = 4
// 12 / 0 = error: cannot divide by zero
// 12 % 5 = 2
// 12 ^ 2 = error: unknown operator ^

// ---- ANSWER ----
// Switch on the operator symbol and return from each case.
// Handle divide by zero and unknown operators separately.
