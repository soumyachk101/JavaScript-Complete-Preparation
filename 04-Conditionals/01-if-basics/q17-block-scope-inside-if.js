/* =============================================================
   04-Conditionals / 01-if-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// If you declare a variable with `let` inside an `if` block, can you read it
// after the block ends? Demonstrate the error using try/catch.

// ---- EXPLANATION ----
// `let` and `const` are block-scoped - whatever curly braces they're declared
// inside, they only exist within those braces.
// Once the `if` block ends, the variable no longer exists; using it outside
// throws a ReferenceError.
// ReferenceError is a RUNTIME error, so it can be caught with try/catch.
// Solution: declare the variable outside the `if`, and only assign the value
// inside the block.
// (`var` behaves differently - it does not respect block scope - but `var` is
// best avoided nowadays anyway.)

// ---- CODE ----
const isLoggedIn = true;

if (isLoggedIn) {
  let sessionToken = "abc123";
  console.log("Inside the block, sessionToken =", sessionToken);
}

try {
  console.log(sessionToken);
} catch (error) {
  console.log("Error when accessed outside:", error.name);
  console.log("Message:", error.message);
}

let welcomeMessage = "";
if (isLoggedIn) {
  welcomeMessage = "Welcome";
}
console.log("Declaring outside means it's available outside too:", welcomeMessage);

// ---- OUTPUT ----
// Inside the block, sessionToken = abc123
// Error when accessed outside: ReferenceError
// Message: sessionToken is not defined
// Declaring outside means it's available outside too: Welcome

// ---- ANSWER ----
// A variable declared with `let` inside an if block cannot be accessed outside it.
// If you need it outside, declare it outside and only assign the value inside.
