/* =============================================================
   04-Conditionals / 04-ternary-operator / Q18
   ============================================================= */

// ---- QUESTION ----
// Can you put multiple statements, or a statement like `let`, inside a branch of
// a ternary operator?

// ---- EXPLANATION ----
// No. Only an expression fits in a ternary's branch, not a statement.
// let, const, if, for, return -- these are all statements, so a SyntaxError occurs.
// This error happens at parse-time, so a normal try/catch can't catch it.
// Below, eval() is used to run it as a string so the file itself still runs cleanly.

// ---- CODE ----
const badCode = 'const orderStatus = true ? let temporaryValue = 1 : 2;';
try {
  eval(badCode);
} catch (caughtError) {
  console.log("bad code:", badCode);
  console.log("error name:", caughtError.name);
}

// Right way: use if / else when a statement is needed
const isPaid = true;
let orderStatus;
if (isPaid) {
  const paymentNote = "payment received";
  orderStatus = "confirmed (" + paymentNote + ")";
} else {
  orderStatus = "pending";
}
console.log("orderStatus =", orderStatus);

// ---- OUTPUT ----
// bad code: const orderStatus = true ? let temporaryValue = 1 : 2;
// error name: SyntaxError
// orderStatus = confirmed (payment received)

// ---- ANSWER ----
// Only an expression fits in a ternary's branch, not a statement -> SyntaxError otherwise.
// Use if/else when multiple statements are needed.
