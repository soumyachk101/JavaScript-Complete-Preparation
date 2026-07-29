/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q01
   ============================================================= */

// ---- QUESTION ----
// What is scope, and what are the main kinds of scope in JavaScript?

// ---- EXPLANATION ----
// Scope is the region of code where a variable is visible. JavaScript has
// global scope (outside everything), function scope (inside a function) and
// block scope (inside any pair of braces, for let and const).
// The practical value: variables declared inside stay inside, so two functions
// can use the same name without colliding.

// ---- CODE ----
const globalMessage = "visible everywhere";

function showLocalScope() {
  const localMessage = "only inside this function";
  console.log("inside function, global:", globalMessage);
  console.log("inside function, local :", localMessage);
}

showLocalScope();

try {
  console.log(localMessage);
} catch (error) {
  console.log("outside function:", error.constructor.name);
}

// ---- OUTPUT ----
// inside function, global: visible everywhere
// inside function, local : only inside this function
// outside function: ReferenceError

// ---- ANSWER ----
// Scope is where a variable can be seen: global, function and block scope.
