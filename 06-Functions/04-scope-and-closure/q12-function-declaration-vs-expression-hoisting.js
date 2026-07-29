/* =============================================================
   06-Functions / 04-scope-and-closure / Q12
   ============================================================= */

// ---- QUESTION ----
// Why can you call a function declaration before it is written, but not a function expression stored in a var?

// ---- EXPLANATION ----
// A function declaration is fully hoisted, so it can be called even above where it's written.
// But for a function expression written with var, only the var name is hoisted, its value stays undefined.
// So calling it early throws a "x is not a function" TypeError, not a ReferenceError - remember this difference.
// If it's an arrow function written with const/let, it hits the TDZ instead and gives a ReferenceError.
// Common bug: calling a helper at the top of the file, while `const helper = () => {}` is written further down -> crash.

// ---- CODE ----
console.log("declaration called early ->", addNumbers(2, 3));

function addNumbers(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

try {
  console.log(multiplyNumbers(2, 3));
} catch (error) {
  console.log("var function expression ->", error.name + ": " + error.message);
}

var multiplyNumbers = function (firstNumber, secondNumber) {
  return firstNumber * secondNumber;
};

console.log("after definition ->", multiplyNumbers(2, 3));

try {
  console.log(divideNumbers(10, 2));
} catch (error) {
  console.log("const arrow function ->", error.name + ": " + error.message);
}

const divideNumbers = (firstNumber, secondNumber) => firstNumber / secondNumber;
console.log("after definition ->", divideNumbers(10, 2));

// ---- OUTPUT ----
// declaration called early -> 5
// var function expression -> TypeError: multiplyNumbers is not a function
// after definition -> 6
// const arrow function -> ReferenceError: Cannot access 'divideNumbers' before initialization
// after definition -> 5

// ---- ANSWER ----
// A function declaration is fully hoisted so it can be called early; a var function expression stays undefined (TypeError),
// while a const/arrow stays in the TDZ (ReferenceError).
