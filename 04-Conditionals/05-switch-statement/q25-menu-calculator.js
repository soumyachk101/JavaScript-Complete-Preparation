/* =============================================================
   04-Conditionals / 05-switch-statement / Q25
   ============================================================= */

// ---- QUESTION ----
// Write a small menu driven calculator that uses a switch on the operator symbol
// and also handles divide by zero and unknown operators.

// ---- BEKKHA (Bangla) ----
// Calculator switch-er classic example: operator symbol-er upor switch.
// Proti case-e return dile break lagbe na ar code choto thake.
// Edge case gulo bhulo na -> divide by zero ar unknown operator.
// Division-e 0 check na korle JS Infinity dey, error dey na.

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
        return "error: zero diye bhag kora jay na";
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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Operator symbol-er upor switch koro ar proti case-e return dao.
// Divide by zero ar unknown operator alada kore handle korte hobe.
