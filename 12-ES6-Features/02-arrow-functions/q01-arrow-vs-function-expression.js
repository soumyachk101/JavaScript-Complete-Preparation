/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you rewrite a classic function expression as an arrow function, and
// what stays the same?

// ---- EXPLANATION ----
// An arrow function is a shorter way to write a function expression: drop the
// function keyword and put => between the parameter list and the body.
// ES6 added it because callbacks were drowning in the word "function".
// The call result is identical - same parameters, same return value, and it is
// still a real function value you can store in a variable and pass around.
// The trap: shorter syntax does not mean "same thing" - arrows behave
// differently for this, arguments and new, which later questions cover.

// ---- CODE ----
const doubleClassic = function (number) {
  return number * 2;
};

const doubleArrow = (number) => {
  return number * 2;
};

console.log("classic result:", doubleClassic(21));
console.log("arrow result  :", doubleArrow(21));
console.log("typeof classic:", typeof doubleClassic);
console.log("typeof arrow  :", typeof doubleArrow);
console.log("same output for 7?", doubleClassic(7) === doubleArrow(7));

// ---- OUTPUT ----
// classic result: 42
// arrow result  : 42
// typeof classic: function
// typeof arrow  : function
// same output for 7? true

// ---- ANSWER ----
// Replace `function (params) { ... }` with `(params) => { ... }`; the value is
// still a function and returns exactly the same result.
