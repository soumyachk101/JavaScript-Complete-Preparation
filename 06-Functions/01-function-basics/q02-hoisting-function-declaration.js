/* =============================================================
   06-Functions / 01-function-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// Can you call a function declaration before the line where it is written?

// ---- EXPLANATION ----
// Yes, you can. A function declaration is fully hoisted to the top -
// not just the name, but the body along with it.
// So a function defined lower in the file can still be called from above.
// This behavior only applies to declarations, not expressions.
// A bug happens when someone assumes an expression would behave the same way.

// ---- CODE ----
console.log("call before defining ->", calculateTotalPrice(100, 2));

function calculateTotalPrice(unitPrice, quantity) {
  return unitPrice * quantity;
}

console.log("call after defining ->", calculateTotalPrice(50, 3));

// ---- OUTPUT ----
// call before defining -> 200
// call after defining -> 150

// ---- ANSWER ----
// Function declarations are hoisted along with their body, so calling them early is safe.
