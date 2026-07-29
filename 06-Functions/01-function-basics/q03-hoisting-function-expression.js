/* =============================================================
   06-Functions / 01-function-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if you call a function expression before its definition line?

// ---- EXPLANATION ----
// For a function expression, only the variable is hoisted, not the function body.
// With `var`, the variable stays undefined -> "is not a function" error.
// With `const`/`let`, the variable stays in the TDZ -> ReferenceError.
// So an expression must always be called AFTER it is defined.

// ---- CODE ----
try {
  console.log(varStyleGreeting("Soumya"));
} catch (caughtError) {
  console.log("var error ->", caughtError.message);
}

try {
  console.log(constStyleGreeting("Soumya"));
} catch (caughtError) {
  console.log("const error ->", caughtError.message);
}

var varStyleGreeting = function (userName) {
  return "Hi " + userName;
};

const constStyleGreeting = function (userName) {
  return "Hi " + userName;
};

console.log("now everything works ->", varStyleGreeting("Soumya"), "/", constStyleGreeting("Rahul"));

// ---- OUTPUT ----
// var error -> varStyleGreeting is not a function
// const error -> Cannot access 'constStyleGreeting' before initialization
// now everything works -> Hi Soumya / Hi Rahul

// ---- ANSWER ----
// In an expression, the variable is hoisted, not the function value. Calling it early throws an error.
