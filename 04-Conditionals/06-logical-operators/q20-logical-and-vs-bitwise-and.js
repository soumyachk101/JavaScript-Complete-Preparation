/* =============================================================
   04-Conditionals / 06-logical-operators / Q20
   ============================================================= */

// ---- QUESTION ----
// Are the logical `&&` and the bitwise `&` the same operator with a typo
// difference? Show exactly how their results differ.

// ---- EXPLANATION ----
// && is the logical operator: it returns an operand's value, and short circuits.
// & is the bitwise operator: it converts to numbers and does a bit-by-bit AND, giving a number.
// So `1 && 2` -> 2, but `1 & 2` -> 0 (the bits don't overlap).
// & doesn't short circuit, both sides are always evaluated - side effects run too.

// ---- CODE ----
console.log("5 && 3 =", 5 && 3, "| 5 & 3 =", 5 & 3);
console.log("1 && 2 =", 1 && 2, "| 1 & 2 =", 1 & 2);
console.log("true && true =", true && true, "| true & true =", true & true);
console.log("typeof (true && true) =", typeof (true && true));
console.log("typeof (true & true)  =", typeof (true & true));

function checkPermission(label) {
  console.log("  checkPermission() ran for", label);
  return true;
}

console.log("false && checkPermission('with-and') =", false && checkPermission("with-and"));
console.log("false & checkPermission('with-bitwise') =", false & checkPermission("with-bitwise"));
console.log("notice: the function ran for &, but not for &&");

// ---- OUTPUT ----
// 5 && 3 = 3 | 5 & 3 = 1
// 1 && 2 = 2 | 1 & 2 = 0
// true && true = true | true & true = 1
// typeof (true && true) = boolean
// typeof (true & true)  = number
// false && checkPermission('with-and') = false
//   checkPermission() ran for with-bitwise
// false & checkPermission('with-bitwise') = 0
// notice: the function ran for &, but not for &&

// ---- ANSWER ----
// && is logical, it gives an operand's value and short circuits. & is bitwise, it
// always gives a number and evaluates both sides. Always use && in conditions.
