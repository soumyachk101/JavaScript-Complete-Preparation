/* =============================================================
   06-Functions / 04-scope-and-closure / Q12
   ============================================================= */

// ---- QUESTION ----
// Why can you call a function declaration before it is written, but not a function expression stored in a var?

// ---- BEKKHA (Bangla) ----
// Function declaration puro function ta sohoto hoist hoy, tai declaration er upore theke o call kora jay.
// Kintu var diye lekha function expression e shudhu var naam ta hoist hoy, value undefined thake.
// Tai age call korle "x is not a function" TypeError ashe, ReferenceError noy - ei difference ta mone rakho.
// const/let diye lekha arrow function hole TDZ hit kore ReferenceError dey.
// Common bug: file er upore helper call kore niche const helper = () => {} likhe rakha -> crash.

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

// ---- UTTOR (short answer) ----
// Function declaration pura hoist hoy tai age call kora jay; var function expression undefined thake (TypeError),
// const/arrow TDZ e thake (ReferenceError).
