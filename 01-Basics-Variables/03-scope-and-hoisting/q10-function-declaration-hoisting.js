/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q10
   ============================================================= */

// ---- QUESTION ----
// Can you call a function before the line where it is defined?

// ---- EXPLANATION ----
// If it is a function DECLARATION (function greet() { }), yes - the entire
// function is hoisted, body and all, so it is callable from anywhere in the
// scope.
// If it is a function EXPRESSION assigned to const or let, no - the variable
// is still in the TDZ, so you get a ReferenceError.

// ---- CODE ----
console.log(greetUser("Soumya"));       // works

function greetUser(userName) {
  return "Hello " + userName;
}

try {
  console.log(farewellUser("Soumya"));
} catch (error) {
  console.log("function expression called early:", error.constructor.name);
}

const farewellUser = function (userName) {
  return "Bye " + userName;
};

console.log(farewellUser("Soumya"));    // works now

// ---- OUTPUT ----
// Hello Soumya
// function expression called early: ReferenceError
// Bye Soumya

// ---- ANSWER ----
// Yes for function declarations (fully hoisted), no for function expressions.
