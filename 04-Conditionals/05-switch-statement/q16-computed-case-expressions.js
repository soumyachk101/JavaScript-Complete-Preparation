/* =============================================================
   04-Conditionals / 05-switch-statement / Q16
   ============================================================= */

// ---- QUESTION ----
// Must a `case` label be a literal value, or can it be a computed expression
// like a variable or a calculation?

// ---- EXPLANATION ----
// A case label can be any expression -> a variable, a calculation, a function call.
// While the switch runs, each case's expression is evaluated, then matched with ===.
// Important: cases are evaluated one by one from top to bottom, not all at once beforehand.
// So if a case contains a function call, that function's side effects can run too.

// ---- CODE ----
const baseLimit = 100;
function getBonusLimit() {
  console.log("  getBonusLimit() was called");
  return baseLimit * 3;
}

const requestedLimit = 300;
console.log("requestedLimit =", requestedLimit);

switch (requestedLimit) {
  case baseLimit:
    console.log("baseLimit case matched");
    break;
  case baseLimit * 2:
    console.log("baseLimit * 2 case matched");
    break;
  case getBonusLimit():
    console.log("getBonusLimit() case matched ->", requestedLimit);
    break;
  default:
    console.log("no case matched");
}

// ---- OUTPUT ----
// requestedLimit = 300
//   getBonusLimit() was called
// getBonusLimit() case matched -> 300

// ---- ANSWER ----
// A case can hold a variable or calculation, not just a literal.
// Cases are evaluated one by one from top to bottom, then compared with ===.
