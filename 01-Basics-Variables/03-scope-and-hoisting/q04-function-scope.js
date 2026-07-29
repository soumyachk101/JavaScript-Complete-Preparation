/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q04
   ============================================================= */

// ---- QUESTION ----
// Can two different functions use the same variable name safely?

// ---- EXPLANATION ----
// Yes. Each function call gets its own set of local variables, so the same
// name in two functions refers to two completely separate values.
// This is why you can write `let total` in ten functions without any of them
// interfering with the others.

// ---- CODE ----
function calculateCartTotal() {
  let total = 0;
  total += 250;
  return total;
}

function calculateSalaryTotal() {
  let total = 0;
  total += 50000;
  return total;
}

console.log("cart total:", calculateCartTotal());
console.log("salary total:", calculateSalaryTotal());
console.log("they never touched each other");

// ---- OUTPUT ----
// cart total: 250
// salary total: 50000
// they never touched each other

// ---- ANSWER ----
// Yes - each function has its own scope, so identical names stay independent.
