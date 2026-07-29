/* =============================================================
   06-Functions / 01-function-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a function declaration and a function expression?

// ---- EXPLANATION ----
// A function declaration is `function name() {}` - it is a statement by itself.
// A function expression is when a function is assigned as a value to a variable,
// like `const name = function () {}`.
// They look almost the same, but a declaration is fully hoisted while an expression is not.
// New learners who don't understand this difference often get a "not a function" error.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const greetAdmin = function (adminName) {
  return "Hello admin " + adminName;
};

console.log("declaration ->", greetUser("Soumya"));
console.log("expression  ->", greetAdmin("Rahul"));
console.log("typeof both ->", typeof greetUser, typeof greetAdmin);

// ---- OUTPUT ----
// declaration -> Hello Soumya
// expression  -> Hello admin Rahul
// typeof both -> function function

// ---- ANSWER ----
// A declaration is itself a statement, an expression is a value assigned to a variable.
// They behave the same, but there is a difference in hoisting.
